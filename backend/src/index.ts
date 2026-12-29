import { rateLimit } from 'express-rate-limit'
import dotenv from 'dotenv'
import express, { type Request, type Response, type NextFunction } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import cors from 'cors'

import { validarCredenciais, normalizarEmail, validarCadastro } from './validacao'
import { pool, type Usuario } from './db'

dotenv.config()

const app = express()

const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:5173'

app.use(cors({ origin: frontendUrl }))
app.use(express.json())

const proxies = Number(process.env.TRUST_PROXY ?? 0)
if (proxies > 0) {
    app.set('trust proxy', proxies)
}

const PORT = Number(process.env.PORT) || 3000

const segredoLido = process.env.JWT_SECRET

if (!segredoLido) {
    throw new Error('Falta JWT_SECRET no arquivo .env')
}
const JWT_SECRET: string = segredoLido

function autenticar(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({ erro: 'Token não enviado.' })
    }

    const [tipo, token] = authHeader.split(' ')

    if (tipo !== 'Bearer' || !token) {
        return res.status(401).json({ erro: 'Formato de token inválido.' })
    }

    try {
        const resultado = jwt.verify(token, JWT_SECRET)
        res.locals.usuario = resultado
        next()

    } catch (error) {
        console.log(error)
        return res.status(401).json({ erro: 'Token inválido ou expirado.' })
    }
}

const limitadorDeLogin = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: { erro: 'Muitas tentativas. Tente de novo mais tarde.' }
})

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' })
})

app.get('/perfil', autenticar, (req, res) => {
    const usuario = res.locals.usuario
    res.status(200).json({ message: 'Você está autenticado!', email: usuario.email })
})

// CADASTRAR
app.post('/register', async (req, res) => {
    const { email, password } = req.body

    const erroValidacao = validarCredenciais(email, password)

    if (erroValidacao) {
        return res.status(400).json({ erro: erroValidacao })
    }

    const emailNormalizado = normalizarEmail(email)

    const erroCadastro = validarCadastro(emailNormalizado, password)

    if (erroCadastro) {
        return res.status(400).json({ erro: erroCadastro })
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10)

        await pool.query(
            'INSERT INTO usuarios (email, senha_hash) VALUES ($1, $2)',
            [emailNormalizado, passwordHash]
        )

        return res.status(201).json({ message: 'Usuário criado!' })

    } catch (error) {

        if (error instanceof Error && 'code' in error && error.code === '23505') {
            return res.status(409).json({ erro: 'Esse E-mail já existe!' })
        }

        console.log(error)
        res.status(500).json({ erro: 'Erro interno no servidor' })
    }
})

// LOGAR
app.post('/login', limitadorDeLogin, async (req, res) => {
    try {
        const { email, password } = req.body

        const erroValidacao = validarCredenciais(email, password)

        if (erroValidacao) {
            return res.status(400).json({ erro: erroValidacao })
        }

        const emailNormalizado = normalizarEmail(email)

        const resultado = await pool.query<Usuario>(
            'SELECT * FROM usuarios WHERE email = $1',
            [emailNormalizado]
        )

        const usuario = resultado.rows[0]

        if (!usuario) {
            return res.status(401).json({ erro: 'E-mail ou senha inválidos.' })
        }

        const passwordValido = await bcrypt.compare(password, usuario.senha_hash)

        if (passwordValido) {
            const token = jwt.sign(
                { id: usuario.id, email: usuario.email },
                JWT_SECRET,
                { expiresIn: '1h' }
            )

            console.log(req.ip)

            return res.status(200).json({ message: 'Login realizado', token })
        }
        else {
            return res.status(401).json({ erro: 'E-mail ou senha inválidos.' })
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({ erro: 'Erro interno no servidor' })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})