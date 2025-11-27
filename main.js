//==================================== Task-1 ================================
//المعطيات
// let age = 24;
// let hasSecurityPass = true;
// let isBlackListed = false;
// let clearanceLevel = 3;



// let age = Number (prompt ("كم عمرك"));
// let hasSecurityPass = confirm("هل لديك تصريح امنى");
// let isBlackListed = confirm("هل انت مدرج ضمن القائمة السوداء؟");
// let clearanceLevel = Number(prompt("ما مستوى التصريح"));

// let message="";


// if (isBlackListed) {
//     message= "تم رفض الدخول: المستخدم محظور.";
// } else if(age < 18 && !hasSecurityPass){
//     message="تم رفض الدخول: الشروط الأساسية غير مكتملة.";
// }else if (isBlackListed &&  age < 18 &&  !hasSecurityPass  &&  clearanceLevel >= 4) {
//     message="تم السماح بالدخول: صلاحية كاملة.";
// }else if (clearanceLevel ==2 || clearanceLevel ==3) {
//     message= "تم السماح بالدخول: صلاحية محدودة.";
// }else if(clearanceLevel == 1){
//     message="تم السماح بالدخول: صلاحية زائر فقط.";
// }

// document.write(`
//     العمر: ${age} <br>
//     هل لديك تصريح امنى: ${hasSecurityPass} <br>
//     هل انت مدرج ضمن القائمة السوداء؟ ${isBlackListed} <br>
//     مستوى التصريح: ${clearanceLevel} <hr>
//     ${message}
//     `)





//=================================== Task-2 ============================================ 

//المعطيات
// let score = 78;
// let attendance = 82;
// let cheatingFlag = false;


// let score = Number(prompt("ادخل النتيجه من (0:100)"));
// let attendance = Number(prompt("ادخل نسبة الحضور"));
// let cheatingFlag = confirm("هل انت غشيت ؟");


// if (cheatingFlag == true) {
//     result = "النتيجة: مستبعد بسبب الغش.";
// }else if (attendance < 60 ) {
//     result = "النتيجة: راسب بسبب انخفاض الحضور.";
// }else if (score >= 70 && attendance >= 90) {
//     result = " مؤهل للتميز الأكاديمي."
// };

// if (score <100 && score>90) {
//     message = "الدرجة: A"
// } else if (score <89 && score>80) {
//     message = "الدرجة: B"
// } else if (score <79 && score>70) {
//     message = "الدرجة: C"
// }else if (score <69 && score>60) {
//     message = "الدرجة: D"
// }else if (score <60 ) {
//     message = "الدرجة: F"
// };


// document.write(`
//     الدرجه: ${score} <br>
//     نسبة الحضور: ${attendance}<br>
//     الغش: ${cheatingFlag}<br>
//     <hr>
//     ${result}<br>
//     ${message}
//     `)






//============================= Task-3 ================================

//المعطيات
// let userType = "premium";   
// let purchaseAmount = 1200;
// let hasCoupon = true;

// let userType = prompt("اختر نوع المستخدم(1,2,3) :1Guest  or  2-Regular  or  3-Premium ");
// let purchaseAmount = Number(prompt("ادخل مبلغ الشراء:"))
// let hasCoupon = confirm("هل لديك كوبون؟");
// let discount = 0;
// let finalPrice = purchaseAmount;

// if (userType == 1) {
//     message = "لا يوجد خصم";
// }
// else if (userType == 2 && purchaseAmount <=500) {
//     discount = purchaseAmount * 0.05; //5%
//     message = purchaseAmount - discount; //السعر بعد الخصم
// }
// else if (userType == 3 && purchaseAmount <=500 ) {
//     discount = purchaseAmount * 0.10; //10%
//     message = purchaseAmount - discount; 
// }
// else if (purchaseAmount <=1000) {
//     discount = purchaseAmount * 0.15; //15%
//     message = purchaseAmount - discount; 
// };

// if (hasCoupon) {
//     discount = purchaseAmount * 0.05 + discount; //5%
//     message = purchaseAmount - discount; 
// }


// document.write(`
//     السعر بعد الخصم: ${message}
//     `)


