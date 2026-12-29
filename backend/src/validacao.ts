export function validarCredenciais(email: unknown, password: unknown): string | null {
    if (!email || !password) {
        return 'E-mail e Senha são obrigatórios!'
    }

    if (typeof email !== 'string' || typeof password !== 'string') {
        return 'E-mail e Senha precisam ser textos!'
    }

    const emailTrim = email.trim()
    const passwordTrim = password.trim()

    if (!emailTrim || !passwordTrim) {
        return 'E-mail e Senha não podem ser vazios!'
    }

    return null
}

export function normalizarEmail(email: string): string {
    return email.trim().toLowerCase()
}

export function validarCadastro(email: string, password: string): string | null {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const mensagemErro: string[] = []

    if (email.length > 255 || !regex.test(email)) {
        mensagemErro.push('E-mail precisa ser válido!')
    }

    if (password.length < 8) {
        mensagemErro.push('Senha precisa ter no mínimo 8 caracteres!')
    } 
    
    if (password.length > 72) {
        mensagemErro.push('Senha não pode ter mais de 72 caracteres!')
    }

    return mensagemErro.join('. ') || null
}