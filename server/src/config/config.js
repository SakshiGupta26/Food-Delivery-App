import dotenv from "dotenv";

dotenv.config();

export default config = createAcessToken = {
    MONGO_URL:process.env.MONGO_URL,
    ACCESS_TOKEN_SECRET:process.env.ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_SECRET:process.env.REFRESH_TOKEN_SECRET,
}