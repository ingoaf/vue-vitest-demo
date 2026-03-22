export const getNationalityForName = async (name: string): Promise<string> => {
  const resp = await fetch(`https://api.nationalize.io/?name=${name}`)
  const respJson = await resp.json()

  return respJson.country?.[0]?.country_id ?? ''
}

export type CountryAndFlag = {
  country: string
  flag: string
}

export const getCountryAndFlag = async (code: string): Promise<CountryAndFlag> => {
  const resp = await fetch(`https://restcountries.com/v3.1/alpha/${code}`)
  const respJson = await resp.json()

  return { country: respJson[0]?.name?.common ?? '', flag: respJson[0]?.flag ?? '' }
}
