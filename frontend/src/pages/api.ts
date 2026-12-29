const url = import.meta.env.VITE_API_URL

if (!url) {
    throw new Error('Falta VITE_API_URL no arquivo .env do frontend')
}

export const API_URL: string = url