export const validatePasswordMatch = (password: string, confirmPassword: string): boolean => {
  return password === confirmPassword && password.length > 0 && confirmPassword.length > 0;
};

export const validateAge = (birthDate: string, minimumAge: number = 13): boolean => {
  const birthDateParts = birthDate.split('-');
  if (birthDateParts.length !== 3) return false;
  
  const year = parseInt(birthDateParts[0]);
  const month = parseInt(birthDateParts[1]);
  const day = parseInt(birthDateParts[2]);
  
  const date = new Date(year, month - 1, day);
  if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) {
    return false;
  }
  
  const today = new Date();
  const age = today.getFullYear() - year;
  const hasHadBirthdayThisYear = today >= new Date(today.getFullYear(), month - 1, day);
  
  return age > minimumAge || (age === minimumAge && hasHadBirthdayThisYear);
};

export const validateDateComponents = (dd: string, mm: string, yy: string, minimumAge: number = 13) => {
  const day = parseInt(dd);
  const month = parseInt(mm);
  const year = parseInt(yy);
  
  if (isNaN(day) || day < 1 || day > 31) {
    return { isValid: false, error: 'Día inválido' };
  }
  
  if (isNaN(month) || month < 1 || month > 12) {
    return { isValid: false, error: 'Mes inválido' };
  }
  
  if (isNaN(year) || year < 1900 || year > new Date().getFullYear()) {
    return { isValid: false, error: 'Año inválido' };
  }

  const birthDate = new Date(year, month - 1, day);
  if (birthDate.getDate() !== day || birthDate.getMonth() !== month - 1 || birthDate.getFullYear() !== year) {
    return { isValid: false, error: 'Fecha inválida' };
  }

  const today = new Date();
  const age = today.getFullYear() - year;
  const hasHadBirthdayThisYear = today >= new Date(today.getFullYear(), month - 1, day);
  
  if (age < minimumAge || (age === minimumAge && !hasHadBirthdayThisYear)) {
    return { isValid: false, error: `Debes ser mayor de ${minimumAge} años` };
  }

  const formattedDate = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  return { isValid: true, formattedDate };
};