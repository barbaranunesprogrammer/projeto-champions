import {Request,Response}from "express";
import {  getPlayerByIdServices, getPlayerServices } from "../services/players-services";


export const getPlayer =async (req:Request,res:Response)=>{
    const httpResponse = await getPlayerServices()
    
   
    res.status(httpResponse.statusCode).json(httpResponse.body);
}
export const getPlayerById = async (req:Request,res:Response)=>{
    const id =parseInt(req.params.id) ;
    const httpResponse = await getPlayerByIdServices(id);
    res.status (httpResponse.statusCode).json (httpResponse.body);

}