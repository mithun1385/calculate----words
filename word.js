       function cal(){
             let word=document.getElementById("word").value
             let val=word.trim().split(" ").length
             let result=document.getElementById("result")
             result.innerHTML=val

        }