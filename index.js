
$(document).ready(function(){
  $("#btn").click(function(){

    // 1. Values lena - agar khali ho to 0 samjho
    var math = Number($("#math").val()) || 0;
    var urdu = Number($("#urdu").val()) || 0;
    var english = Number($("#english").val()) || 0;
    var comp = Number($("#comp").val()) || 0;
    var physics = Number($("#physics").val()) || 0;

    // 2. Total
    var total = math + urdu + english + comp + physics;
    $("#total").text(total);

    // 3. Percentage - har subject 100 ka hai, total 500
    var per = (total / 500) * 100;
    $("#per").text(per.toFixed(0));

    // 4. Grade
    var grade = "";
    if(per >= 80){ grade = "A+"; }
    else if(per >= 70){ grade = "A"; }
    else if(per >= 60){ grade = "B+"; }
    else if(per >= 50){ grade = "B"; }
    else if(per >= 40){ grade = "C"; }
    else { grade = "F"; }
    $("#grade").text(grade);

    // 5. Pass / Fail - agar kisi me 40 se kam ho to Fail
    if(math < 40 || urdu < 40 || english < 40 || comp < 40 || physics < 40){
      $("#status").text("You Are Fail").css("background","red");
    } else {
      $("#status").text("You Are Pass").css("background","#00a8d6");
    }

  });
});
