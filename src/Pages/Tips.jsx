import React from "react";
import MainLayout from "../Templates/MainLayout";

const Tips = () => {
  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto px-6 py-10">

       
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          เคล็ดลับการท่องเที่ยว
        </h1>

        <hr className="border-t-2 border-gray-300 mb-6" />

      
        
        <div className="flex justify-center mb-8">
          <img
            src="/images/5.jpeg"
            alt="ภาพท่องเที่ยว"
            className="w-full max-w-4xl rounded-xl shadow-lg"
          />
        </div>

        {/* Content */}
        <div className="bg-white p-6 rounded-xl shadow-md text-gray-700 leading-relaxed space-y-4">
          <p>
            ชายหาดนี้ไม่ต้องรอไม่ว่าเราจะไปเที่ยวกับแก๊งค์เพื่อน กับแฟน กับครอบครัว  บางคนอาจจะเอาไปปรับคำให้แซ่บขึ้นได้นะคะ เราไม่คิด แต่เชื่อว่ามีครบทุกแนวเลยทั้งแนวหยอด อ่อย หรือแม้แต่แอบชอบแบบสู้แล้วแต่ไม่พอจะชนะคนในใจแกไง 
          </p>

          
        </div>

      </div>
    </MainLayout>
  );
};

export default Tips;
