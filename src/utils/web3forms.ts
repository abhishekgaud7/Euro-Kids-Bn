export interface Web3FormsPayload {
  subject: string;
  [key: string]: string | number | boolean | undefined;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const getWeb3FormsKey = (): string => {
  const envKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();
  if (envKey && UUID_REGEX.test(envKey)) return envKey;

  try {
    const savedKey = localStorage.getItem('eurokids_web3forms_key')?.trim();
    if (savedKey && UUID_REGEX.test(savedKey)) return savedKey;
  } catch {
    // Ignore storage read errors.
  }

  return '2fb5af16-e959-4beb-a6c4-a72ddd0c8314';
};

export const sendWeb3FormsNotification = async (payload: Web3FormsPayload): Promise<boolean> => {
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: getWeb3FormsKey(),
        from_name: 'EuroKids Balwant Nagar Website',
        ...payload
      })
    });

    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
};
