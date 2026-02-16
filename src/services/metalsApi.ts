export interface MetalData {
    name: string;
    price: number;
    previousOpen: number;
    previousClose: number;
    timestamp: string;
}

interface MetalBase {
    name: string;
    basePrice: number;
}

const METALS: MetalBase[] = [
    { name: 'Gold', basePrice: 2650 },
    { name: 'Silver', basePrice: 31 },
    { name: 'Platinum', basePrice: 1020 },
    { name: 'Palladium', basePrice: 980 },
];

/**
 * Returns a random number between min and max (inclusive).
 */
function randomInRange(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

/**
 * Simulates a random price variation around the base price (±3%).
 */
function generatePrice(basePrice: number): number {
    const variation = basePrice * randomInRange(-0.03, 0.03);
    return parseFloat((basePrice + variation).toFixed(2));
}

/**
 * Generates a single MetalData object with realistic simulated values.
 */
function generateMetalData(metal: MetalBase): MetalData {
    return {
        name: metal.name,
        price: generatePrice(metal.basePrice),
        previousOpen: generatePrice(metal.basePrice),
        previousClose: generatePrice(metal.basePrice),
        timestamp: new Date().toISOString(),
    };
}

/**
 * Simulates network delay between 1–2 seconds.
 */
function simulateDelay(): Promise<void> {
    const delay = randomInRange(1000, 2000);
    return new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * Randomly throws an error with 10–15% probability to test error UI.
 */
function maybeThrowError(): void {
    const errorChance = randomInRange(0.1, 0.15);
    if (Math.random() < errorChance) {
        throw new Error('Network request failed. Please try again.');
    }
}

/**
 * Auto-retries an async operation up to maxRetries times.
 * Only surfaces the error if all attempts fail.
 */
async function withRetry<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
): Promise<T> {
    let lastError: Error | null = null;
    for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            return await fn();
        } catch (err: any) {
            lastError = err;
        }
    }
    throw lastError;
}

/**
 * Fetches all metal prices.
 * Simulates network delay and random errors with auto-retry.
 */
export async function fetchAllMetals(): Promise<MetalData[]> {
    return withRetry(async () => {
        await simulateDelay();
        maybeThrowError();
        return METALS.map(generateMetalData);
    });
}

/**
 * Fetches price detail for a single metal by name.
 * Simulates network delay and random errors with auto-retry.
 */
export async function fetchMetalDetail(name: string): Promise<MetalData> {
    return withRetry(async () => {
        await simulateDelay();
        maybeThrowError();

        const metal = METALS.find(
            m => m.name.toLowerCase() === name.toLowerCase(),
        );

        if (!metal) {
            throw new Error(`Metal "${name}" not found.`);
        }

        return generateMetalData(metal);
    });
}
