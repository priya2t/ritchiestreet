// src/api/wordpress.js
import axios from 'axios';

// WordPress configuration
const WP_URL = process.env.REACT_APP_WORDPRESS_URL || 'http://localhost/rich/rich_wordpress';
const WP_API = `${WP_URL}/wp-json/wp/v2`;
const WC_API = `${WP_URL}/wp-json/wc/v3`;
const CUSTOM_API = `${WP_URL}/wp-json/custom/v1`;

// WooCommerce API keys from environment
const CONSUMER_KEY = process.env.REACT_APP_WC_CONSUMER_KEY;
const CONSUMER_SECRET = process.env.REACT_APP_WC_CONSUMER_SECRET;

// Convert an axios error into a user-friendly message. Axios reports
// request-level failures (DNS failure, CORS block, connection refused) with
// the generic message "Network Error" and no response object.
export const apiErrorMessage = (err, fallback) => {
    if (err && err.response && err.response.data) {
        const data = err.response.data;
        if (data.message) return data.message;
        if (data.code) return `Error: ${data.code}`;
    }
    if (err && err.message === 'Network Error') {
        return 'Unable to reach the server. Please check your internet connection and try again.';
    }
    return (err && err.message) || fallback;
};

// Fetch all products from WooCommerce
export const getProducts = async (page = 1, perPage = 12) => {
    try {
        const response = await axios.get(`${WC_API}/products`, {
            params: {
                consumer_key: CONSUMER_KEY,
                consumer_secret: CONSUMER_SECRET,
                page: page,
                per_page: perPage,
                status: 'publish'
            }
        });
        return {
            products: response.data,
            total: response.headers['x-wp-total'],
            totalPages: response.headers['x-wp-totalpages']
        };
    } catch (error) {
        console.error('Error fetching products:', error);
        return { products: [], total: 0, totalPages: 0 };
    }
};

// Fetch single product by ID
export const getProduct = async (id) => {
    try {
        const response = await axios.get(`${WC_API}/products/${id}`, {
            params: {
                consumer_key: CONSUMER_KEY,
                consumer_secret: CONSUMER_SECRET
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
};

// Fetch product categories
export const getCategories = async () => {
    try {
        const response = await axios.get(`${WC_API}/products/categories`, {
            params: {
                consumer_key: CONSUMER_KEY,
                consumer_secret: CONSUMER_SECRET,
                per_page: 100
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
};

// Fetch products by category
export const getProductsByCategory = async (categoryId) => {
    try {
        const response = await axios.get(`${WC_API}/products`, {
            params: {
                consumer_key: CONSUMER_KEY,
                consumer_secret: CONSUMER_SECRET,
                category: categoryId,
                status: 'publish'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching products by category:', error);
        return [];
    }
};

// Fetch WordPress posts/pages
export const getPosts = async () => {
    try {
        const response = await axios.get(`${WP_API}/posts`);
        return response.data;
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
};

// Product search using custom WordPress endpoint (no WooCommerce auth required)
export const searchProducts = async (searchTerm, limit = 12, page = 1) => {
    try {
        if (!searchTerm || searchTerm.trim().length < 2) {
            return { success: true, products: [], total: 0, totalPages: 0, currentPage: 1 };
        }
        const response = await axios.get(`${WP_URL}/wp-json/custom/v1/search-products`, {
            params: {
                search: searchTerm.trim(),
                limit,
                page
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error searching products:', error);
        return { success: false, products: [], total: 0, totalPages: 0, currentPage: 1 };
    }
};

// Search product suggestions for live dropdown (top 5)
export const searchSuggestions = async (searchTerm) => {
    try {
        if (!searchTerm || searchTerm.trim().length < 2) {
            return { success: true, products: [] };
        }
        const response = await axios.get(`${WP_URL}/wp-json/custom/v1/search-products`, {
            params: {
                search: searchTerm.trim(),
                suggestions: 5,
                limit: 5
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching search suggestions:', error);
        return { success: false, products: [] };
    }
};

// Register new WordPress user using custom endpoint
export const registerUser = async (userData) => {
    try {
        console.log('Registration request URL:', `${WP_URL}/wp-json/custom/v1/register`);
        console.log('Registration payload:', userData);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/register`, userData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Registration response status:', response.status);
        console.log('Registration response data:', response.data);
        
        return response.data;
    } catch (error) {
        console.error('Error registering user:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Send OTP to phone number
export const sendOTP = async (phone) => {
    try {
        console.log('Send OTP request for phone:', phone);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/send-otp`, { phone }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Send OTP response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error sending OTP:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Verify OTP and login
export const verifyOTP = async (phone, otp) => {
    try {
        console.log('Verify OTP request for phone:', phone);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/verify-otp`, { phone, otp }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Verify OTP response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error verifying OTP:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Send Login OTP (for existing users)
export const sendLoginOTP = async (phone) => {
    try {
        console.log('Send Login OTP request for phone:', phone);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/send-login-otp`, { phone }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Send Login OTP response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error sending login OTP:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Verify Login OTP and login
export const verifyLoginOTP = async (phone, otp) => {
    try {
        console.log('Verify Login OTP request for phone:', phone);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/verify-login-otp`, { phone, otp }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Verify Login OTP response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error verifying login OTP:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Request Login OTP (for existing users - accepts email or phone)
export const requestLoginOTP = async (identifier) => {
    try {
        console.log('Request Login OTP for identifier:', identifier);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/request-login-otp`, { identifier }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Request Login OTP response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error requesting login OTP:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Verify Login OTP with identifier (email or phone)
export const verifyLoginOTPWithIdentifier = async (identifier, otp) => {
    try {
        console.log('Verify Login OTP for identifier:', identifier);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/verify-login-otp`, { identifier, otp }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Verify Login OTP response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error verifying login OTP:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Request Registration OTP (for new users - accepts email or phone)
export const requestRegistrationOTP = async (identifier) => {
    try {
        console.log('Request Registration OTP for identifier:', identifier);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/request-registration-otp`, { identifier }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Request Registration OTP response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error requesting registration OTP:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Verify Registration OTP with identifier (email or phone)
export const verifyRegistrationOTP = async (identifier, otp) => {
    try {
        console.log('Verify Registration OTP for identifier:', identifier);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/verify-registration-otp`, { identifier, otp }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Verify Registration OTP response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error verifying registration OTP:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Submit Contact Us form
export const submitContactForm = async (formData) => {
    try {
        console.log('Submit Contact form:', formData);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/submit-contact`, formData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Contact form response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error submitting contact form:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Submit Service Enquiry form
export const submitServiceForm = async (formData) => {
    try {
        console.log('Submit Service form:', formData);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/submit-service`, formData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Service form response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error submitting service form:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Submit account deletion request
export const submitAccountDeletion = async (formData) => {
    try {
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/request-account-deletion`, formData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        return response.data;
    } catch (error) {
        console.error('Error submitting account deletion request:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Submit Newsletter subscription
export const submitNewsletter = async (email) => {
    try {
        console.log('Submit Newsletter:', email);
        
        const response = await axios.post(`${WP_URL}/wp-json/custom/v1/submit-newsletter`, {
            email
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Newsletter response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error subscribing to newsletter:', error);
        console.error('Error response status:', error.response?.status);
        console.error('Error response data:', error.response?.data);
        throw error;
    }
};

// Visitor count API functions
// Visitor count API functions

export const getVisitorCount = async () => {
    try {
        console.log(
            'Fetching visitor count from:',
            `${CUSTOM_API}/visitor-count`
        );

        const response = await axios.get(
            `${CUSTOM_API}/visitor-count`
        );

        console.log(
            'Visitor count response:',
            response.data
        );

        return response.data;

    } catch (error) {

        console.error(
            'Error fetching visitor count:',
            error
        );

        console.error(
            'Error details:',
            error.response?.data
        );

        console.error(
            'Error status:',
            error.response?.status
        );

        return {
            success: false,
            today: 0,
            yesterday: 0,
            total: 0
        };
    }
};


export const incrementVisitorCount = async () => {
    try {

        console.log(
            'Incrementing visitor count at:',
            `${CUSTOM_API}/visitor-count/increment`
        );

        const response = await axios.post(
            `${CUSTOM_API}/visitor-count/increment`,
            {},
            {
                withCredentials: true
            }
        );

        console.log(
            'Increment visitor count response:',
            response.data
        );

        return response.data;

    } catch (error) {

        console.error(
            'Error incrementing visitor count:',
            error
        );

        console.error(
            'Error details:',
            error.response?.data
        );

        console.error(
            'Error status:',
            error.response?.status
        );

        return {
            success: false,
            today: 0,
            yesterday: 0,
            total: 0
        };
    }
};