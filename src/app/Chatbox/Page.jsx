import React from 'react';

const Page = (props) => {
 
  let message = props.message;

  return (
    <div className='relative left-210 mt-4 bg-blue-700 p-3 w-60 rounded-2xl text-white'>
      
      <h3 className='mt-1'>{message}</h3>
    </div>
  );
};

export default Page;
