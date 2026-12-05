import React,{createContext,useEffect,useState} from "react";
import {API} from "../api";

// eslint-disable-next-line react-refresh/only-export-components
export const Auth=createContext();
const TOKEN_KEY="hh_access_token",USER_KEY="user";
const readSession=()=>{
 try{
  const token=sessionStorage.getItem(TOKEN_KEY),stored=sessionStorage.getItem(USER_KEY);
  if(!token||!stored)return null;
  const user=JSON.parse(stored);
  if(!user?.id||!user?.role)return null;
  return user;
 }catch{return null;}
};

const AuthContext=({children})=>{
 const [initialSession]=useState(readSession);
 const [user,setUser]=useState(initialSession);
 const [loading,setLoading]=useState(Boolean(initialSession));

 useEffect(()=>{
  const token=sessionStorage.getItem(TOKEN_KEY);
  if(!token||!initialSession)return;
  let active=true;
  API.get("/auth/me").then(({data})=>{if(active)setUser(data);})
   .catch(()=>{
    if(!active)return;
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    setUser(null);
   })
   .finally(()=>{if(active)setLoading(false);});
  return()=>{active=false;};
 },[initialSession]);

 const login=(data,token)=>{
  if(!data?.id||!token)throw new Error("A verified session is required.");
  const safeUser={id:data.id,name:data.name||data.username||"",username:data.username||data.name||"",email:data.email||"",phone:data.phone||"",role:data.role||"user"};
  setUser(safeUser);
  sessionStorage.setItem(USER_KEY,JSON.stringify(safeUser));
  sessio¶»§q«^