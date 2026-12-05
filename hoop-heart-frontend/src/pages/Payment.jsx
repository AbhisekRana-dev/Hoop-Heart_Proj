import React,{useEffect,useMemo,useState} from "react";
import {useLocation,useNavigate} from "react-router-dom";
import toast from "react-hot-toast";
import {FaCreditCard,FaLock,FaMoneyBillWave,FaShieldAlt,FaTruck,FaWallet} from "react-icons/fa";
import {API} from "../api";
const money=v=>Number(v||0).toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});
const loadRazorpay=()=>new Promise(resolve=>{
 if(window.Razorpay)return resolve(true);
 const s=document.createElement("script");s.src="https://checkout.razorpay.com/v1/checkout.js";
 s.onload=()=>resolve(true);s.onerror=()=>resolve(false);document.body.appendChild(s);
});

export default function Payment(){
 const location=useLocation(),navigate=useNavigate(),payload=location.state||{};
 const items=useMemo(()=>Array.isArray(payload.items)?payload.items:[],[payload.items]);
 const address=payload.address||null,addressId=payload.addressId||address?.id||"";
 const [method,setMethod]=useState("cod");
 const [gateway,setGateway]=useState({loading:true,enabled:false});
 const [processing,setProcessing]=useState(false);
 const estimate=useMemo(()=>items.reduce((sum,item)=>sum+Math.max(0,Number(item.c_price??item.unitPrice??0))*Math.max(1,Number(item.qty??item.quantity??1)),0),[items]);
 useEffect(()=>{
  let active=true;
  API.get("/payments/config").then(({data})=>{
   if(!active)return;
   setGateway({loading:false,enabled:Boolean(data.razorpayEnabled)});
   if(data.razorpayEnabled)setMethod("upi")¶»§q«^