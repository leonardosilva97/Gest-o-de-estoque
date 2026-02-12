// Utility functions for validation

export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export function isValidCNPJ(cnpj: string): boolean {
    // Remove caracteres não numéricos
    const numbers = cnpj.replace(/\D/g, '');

    // Verifica se tem 14 dígitos
    if (numbers.length !== 14) return false;

    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1+$/.test(numbers)) return false;

    // Validação do primeiro dígito verificador
    let size = numbers.length - 2;
    let digits = numbers.substring(0, size);
    const positions = numbers.substring(size);
    let sum = 0;
    let pos = size - 7;

    for (let i = size; i >= 1; i--) {
        sum += parseInt(digits.charAt(size - i)) * pos--;
        if (pos < 2) pos = 9;
    }

    let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    if (result !== parseInt(positions.charAt(0))) return false;

    // Validação do segundo dígito verificador
    size = size + 1;
    digits = numbers.substring(0, size);
    sum = 0;
    pos = size - 7;

    for (let i = size; i >= 1; i--) {
        sum += parseInt(digits.charAt(size - i)) * pos--;
        if (pos < 2) pos = 9;
    }

    result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    if (result !== parseInt(positions.charAt(1))) return false;

    return true;
}

export function isRequired(value: any): boolean {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
}

export function isPositiveNumber(value: number): boolean {
    return typeof value === 'number' && value > 0;
}

export function isNonNegativeNumber(value: number): boolean {
    return typeof value === 'number' && value >= 0;
}
