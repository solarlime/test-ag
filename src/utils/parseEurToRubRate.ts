export function parseEurToRubRate(xmlText: string): number | undefined {
  // Parse XML using DOMParser
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

  // Find EUR rate
  const currencies = xmlDoc.getElementsByTagName('Valute');
  for (let i = 0; i < currencies.length; i++) {
    const currency = currencies[i];
    const charCode = currency.getElementsByTagName('CharCode')[0]?.textContent;

    if (charCode === 'EUR') {
      const value = currency.getElementsByTagName('Value')[0]?.textContent;
      const nominal = currency.getElementsByTagName('Nominal')[0]?.textContent;

      if (value && nominal) {
        // Parse Russian decimal format (comma as decimal separator)
        const rate = parseFloat(value.replace(',', '.'));
        const nominalNum = parseFloat(nominal.replace(',', '.'));

        // Calculate rate for 1 EUR
        const finalRate = rate / nominalNum;

        return Math.round(finalRate * 100) / 100; // Round to 2 decimal places
      }
    }
  }

  return undefined;
}
