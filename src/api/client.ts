import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { ApiError } from './api.types';

class HandshakeClient {
    private client: AxiosInstance;
    private readonly API_VERSION = 'v1';

    constructor(
        private apiToken: string,
        private baseURL: string = 'https://api.joinhandshake.com'
    ) {
        this.client = axios.create({
            baseURL: `${this.baseURL}/${this.API_VERSION}`,
            headers: {
                'Authorization': `Bearer ${this.apiToken}`,
                'Content-Type': 'application/json',
            },
        });

        this.client.interceptors.response.use(
            this.handleSuccessResponse,
            this.handleErrorResponse
        );
    }

    private handleSuccessResponse(response: AxiosResponse): AxiosResponse {
        return response;
    }

    private handleErrorResponse(error: AxiosError): Promise<ApiError> {
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            const apiError: ApiError = {
                status: error.response.status.toString(),
                code: error.code || 'UNKNOWN_ERROR',
                detail: (error.response.data as any).message || error.message,
            };
            return Promise.reject(apiError);
        } else if (error.request) {
            // The request was made but no response was received
            const apiError: ApiError = {
                status: 'NETWORK_ERROR',
                code: error.code || 'NETWORK_ERROR',
                detail: 'No response received from the server. Please check your internet connection.',
            };
            return Promise.reject(apiError);
        } else {
            // Something happened in setting up the request that triggered an Error
            const apiError: ApiError = {
                status: 'REQUEST_ERROR',
                code: error.code || 'REQUEST_ERROR',
                detail: error.message,
            };
            return Promise.reject(apiError);
        }
    }

    protected async get<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.get<T>(path, config);
        return response.data;
    }

    // You can add other HTTP methods (post, put, delete) as needed.
    protected async post<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.post<T>(path, data, config);
        return response.data;
    }
}

export { HandshakeClient };
