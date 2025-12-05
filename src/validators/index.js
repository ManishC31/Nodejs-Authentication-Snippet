import { body } from "express-validator";

const userRegisterValidator = () => {
  return [
    body("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email"),
    body("username").trim().notEmpty().withMessage("Username is required").isLowercase().withMessage("Username must be in a lowercase"),
    body("password").notEmpty().withMessage("Password is required").trim(),
    body("fullName").trim(),
  ];
};

const userLoginValidator = () => {
  return [
    body("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email"),
    body("password").notEmpty().withMessage("Password is required").trim(),
  ];
};

const userChangeCurrentPasswordValidator = () => {
  return [
    body("oldPassword").notEmpty().withMessage("Old password is required").trim(),
    body("newPassword").notEmpty().withMessage("New password is required").trim(),
  ];
};

const userForgotPasswordValidator = () => {
  return [body("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email")];
};

const userResetForgotPasswordValidator = () => {
  return [body("newPassword").notEmpty().withMessage("New password is required").trim()];
};

export {
  userRegisterValidator,
  userLoginValidator,
  userChangeCurrentPasswordValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
};
