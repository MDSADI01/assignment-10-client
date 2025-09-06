import React from 'react';
import { useNavigate } from 'react-router';

const MembershipCard = ({p}) => {

    const{_id,name,price,duration,benefits} = p;
    const navigate = useNavigate();

    const handlePay = (id) =>{
       
        navigate(`/subscriptionPayment/${id}`)
    }
    return (
        <div className='mb-8'>
       <div>
      <div className="card w-96 h-80 shadow-sm bg-base-200">
        <div className="card-body">
          
          <div className="flex justify-between">
            <h2 className="text-3xl font-bold">{name}</h2>
            <span className="text-xl">৳{price}/{duration}</span>
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-xs">
            {benefits.map((benefit,index)=>(<li key={index}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>{benefit}</span>
            </li>))}
           
          </ul>
          <div className="mt-6">
            <button onClick={()=>handlePay(_id)} className="btn btn-primary btn-block">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
      </div>
    );
};

export default MembershipCard;