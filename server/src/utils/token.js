import jwt from "jsonwebtoken";
import config from "../config/config";

export function createRefreshToken(user){
    jwt.sign({ id: user.id},
        config.REFRESH_TOKEN_SECRET,
        {
            expiresIn: "7d"
        }
    )
}

export function createAcessToken(user){
    jwt.sign({id: user.id},
        config.ACCESS_TOKEN_SECRET,
        {
            expiresIn: "15m"
        }
    )
}

