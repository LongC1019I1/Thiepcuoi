export interface RSVPData {
    name: string;
    attending: boolean;
    message: string;
}

const API_URL = '/api/rsvp';

export const submitRSVP = async (data: RSVPData): Promise<boolean> => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        return result.success === true;
    } catch (error) {
        console.error('Error submitting RSVP:', error);
        return false;
    }
};

export const fetchRSVPs = async () => {
    try {
        const response = await fetch(API_URL);
        return await response.json();
    } catch {
        return [];
    }
};

export const clearRSVPs = async (): Promise<boolean> => {
    try {
        const response = await fetch(API_URL, { method: 'DELETE' });
        const result = await response.json();
        return result.success === true;
    } catch {
        return false;
    }
};
