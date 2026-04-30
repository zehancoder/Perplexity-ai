import dotenv from 'dotenv';
import http from "http";
dotenv.config()
import app from './src/app.js';
import connectToDB from './src/config/database.js';
import { initSocket } from './src/sockets/server.socket.js';
const httpServer = http.createServer(app);
initSocket(httpServer)
connectToDB()
httpServer.listen(process.env.PORT, () => {
    console.log('server run on port 3000')
})