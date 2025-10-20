const bankColors = {
  VISA: ["#1a1f71", "#5a78d1"],        
  MASTERCARD: ["#eb001b", "#f79e1b"],  
  AMEX: ["#006fcf", "#2671b9"],        
  NU: ["#820AD1", "#6d2177"],          
  MERCADOPAGO: ["#0a0a0a", "#5a5a5a"], 
  UALA: ["#191A1E", "#37D498"],        
  STORI: ["#0028FC", "#2d4cff"],       
  HEYBANCO: ["#000000", "#00FF9E"],    
  DIDICARD: ["#ff7d00", "#ffaa55"],    
  PLATACARD: ["#ff7d00", "#ffaa55"],   
  BBVA: ["#004481", "#005ea5"],        
  SANTANDER: ["#EC0000", "#c40000"],   
  CITIBANAMEX: ["#003882", "#0052a2"], 
  BANORTE: ["#E2001A", "#b80015"],     
  HSBC: ["#DB0011", "#b0000e"],        
  SCOTIABANK: ["#DA0028", "#b30020"],  

  DEFAULT: ["#50A078", "#A4CE94"], 
};

const getBankFromNumber = (cardNumber: string): keyof typeof bankColors => {
  if (cardNumber.startsWith("5408") || cardNumber.startsWith("5242")) {
    return "NU";
  }
  if (cardNumber.startsWith("5332")) {
    return "MERCADOPAGO";
  }
  if (cardNumber.startsWith("5480")) {
    return "PLATACARD";
  }
  if (cardNumber.startsWith("5221")) {
    return "DIDICARD";
  }
  if (cardNumber.startsWith("4")) {
    return "VISA";
  }
  if (
    cardNumber.startsWith("51") ||
    cardNumber.startsWith("52") ||
    cardNumber.startsWith("53") ||
    cardNumber.startsWith("54") ||
    cardNumber.startsWith("55")
  ) {
    return "MASTERCARD";
  }
  if (cardNumber.startsWith("34") || cardNumber.startsWith("37")) {
    return "AMEX";
  }
  return "DEFAULT";
};

const getCardColor = (cardNumber: string) => {
  const bank = getBankFromNumber(cardNumber);
  return bankColors[bank];
};

export default getCardColor;
