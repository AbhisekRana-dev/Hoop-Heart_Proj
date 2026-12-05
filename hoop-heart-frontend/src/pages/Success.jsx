import React,{useEffect,useState} from "react";
import {useLocation,useNavigate} from "react-router-dom";
import {FaCheckCircle,FaHome,FaReceipt,FaShieldAlt,FaShoppingBag,FaTruck} from "react-icons/fa";
import {API} from "../api";
const money=v=>Number(v||0).toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});
export default function Success(){
 const location=useLocation(),navigate=useNavigate(),orderId=location.state?.orderId;
 const [order,setOrder]=useState(null),[loading,setLoading]=useState(Boolean(orderId)),[error,setError]=useState("");
 useEffect(()=>{
  let active=true;
  if(!orderId)return()=>{active=false;};
  API.get(`/orders/${encodeURIComponent(orderId)}`).then(({data})=>{if(active)setOrder(data);})
   .catch(e=>{if(active)setError(e.response?.data?.message||"We couldn't load this order. Check your order history.");})
   .finally(()=>{if(active)setLoading(false);});
  return()=>{active=false;};
 },[orderId]);
 if(loading)return <main className="min-h-screen grid place-items-center bg-[#f7f5f1] p-6"><p className="text-sm font-semibold text-slate-600">Loading your order confirmationâ€¦</p></main>;
 if(!order)return <main className="min-h-screen grid place-items-center bg-[#f7f5f1] p-6"><section className="max-w-lg rounded-3xl bg-white p-8 text-center shadow"><FaReceipt className="mx-auto text-3xl text-amber-700"/><h1 className="mt-4 text-2xl font-bold">Order details unavailable</h1><p className="mt-2 text-sm leading-6 text-slate-600"¶»§q«^