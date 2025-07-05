import { loadStripe } from '@stripe/stripe-js';
import { headers } from 'next/headers';

import { getPublishableKey } from '@/api/payment';
