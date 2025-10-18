import *as PlayerRepository from "../repositories/players-repository"
import { noContent, ok } from "../utils/http-helper"

export const getPlayerServices = async () => {
     const data = await PlayerRepository.findAllPlayers()
     let response = null

     if (data) {
          response = await ok(data)
     } else {
          response = await noContent()

     }

     return response
};
export const getPlayerByIdServices = async (id:number) => {
     //pedir para o repository o player com aquele id
     const data = await PlayerRepository.findPlayerById(id);
     let response = null
     if (data){
          response = await ok (data)
     }else{
          response = await noContent()
     }
return response
}