import { NODE_ENV } from "../../../../config/config.service.js"

// 🔹 Global Error Handler
export const globalErrorHandling = (error, req, res, next) => {
    const status = error.cause?.status ?? 500

    return res.status(status).json({
        error_message:
            status === 500
                ? "something went wrong"
                : error.message ?? "something went wrong",
        stack: NODE_ENV === "development" ? error.stack : undefined
    })
}

// 🔹 Base Error Creator
export const errorResponse = ({
    message = "Error",
    status = 400,
    extra = undefined
} = {}) => {
    throw new Error(message, { cause: { status, extra } })
}

// 🔹 Conflict (409)
export const conflictException = ({
    message = "Conflict",
    extra = undefined
} = {}) => {
    return errorResponse({ message, status: 409, extra })
}

// 🔹 Not Found (404)
export const notFoundException = ({
    message = "Not Found",
    extra = undefined
} = {}) => {
    return errorResponse({ message, status: 404, extra })
}

// 🔹 Forbidden (403)
export const forbiddenException = ({
    message = "Forbidden",
    extra = undefined
} = {}) => {
    return errorResponse({ message, status: 403, extra })
}

// 🔹 Bad Request (400)
export const badRequestException = ({
    message = "Bad Request",
    extra = undefined
} = {}) => {
    return errorResponse({ message, status: 400, extra })
}