import { createUserService, deleteUserService, getAllUsersService, getUserByIdService, updateUserService } from "../models/userModel.js";

//Standardized response
const handleResponse = (res, statusCode, data=null, message) => { 
    res.status(statusCode).json({
        status: statusCode,
        data: data,
        message: message
    });
}

export const createUser = async (req, res, next) => {
    try {
        const { name, email } = req.body;
        const newUser = await createUserService(name, email);
        handleResponse(res, 200,newUser, "User created successfully", );
    } catch (error) {
        next(error);
    }
}

export const getAllUsers = async (req, res, next) => {
    try {
        
        const Users = await getAllUsersService();
        handleResponse(res, 200, Users, "Users fetched successfully", );
    } catch (error) {
        next(error);
    }
}

export const getUserById = async (req, res, next) => {
    try {
        const User = await getUserByIdService(req.params.id);
        if (!User) {
            return handleResponse(res, 404, null, "User not found");
        }   
        handleResponse(res, 200, User, "User fetched successfully", );
    } catch (error) {
        next(error);
    }
}

export const updateUser = async (req, res, next) => {
    try {
        const { name, email } = req.body;
        const updatedUser = await updateUserService(req.params.id, name, email);
        if (!updatedUser) {
            return handleResponse(res, 404, null, "User not found");
        } 
        handleResponse(res, 200, updatedUser, "User updated successfully", );
    } catch (error) {
        next(error);
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const deletedUser = await deleteUserService(req.params.id);
        if (!deleteUser) { 
            return handleResponse(res, 404, null, "User not found");
        }
        handleResponse(res, 200, deletedUser, "User deleted successfully", );
    } catch (error) {
        next(error);
    }
}