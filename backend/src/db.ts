import dotenv from 'dotenv'
import { Pool } from 'pg'

dotenv.config()

const DATABASE_URL = process.env.DATABASE_URL

if (!DATABASE_URL) {
    throw new Error('Falta DATABASE_URL no arquivo .env')
}

export const pool = new Pool({
    connectionString: DATABASE_URL,
    connectionTimeoutMillis: 5000,
    query_timeout: 5000
})

pool.on('error', (error) => {
    console.log('Erro numa conexão parada do banco:', error)
})

async function criarTabela() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS usuarios (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) NOT NULL UNIQUE,
                senha_hash VARCHAR(255) NOT NULL
            )
            `)

        console.log('Tabela "usuarios" pronta!')
    } catch (error) {
        console.log('Erro ao criar tabela:', error)
    }
}

export interface Usuario {
    id: number
    email: string
    senha_hash: string
}

criarTabela()