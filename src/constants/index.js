import "dotenv/config";
import { StatusCodes } from "http-status-codes";

const ENV = process.env;
export const { BAD_REQUEST, UNAUTHORIZED, CONFLICT, CREATED, FORBIDDEN, INTERNAL_SERVER_ERROR, NOT_FOUND , OK } = StatusCodes;

export { ENV };