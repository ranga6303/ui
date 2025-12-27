import { StyleSheet,View, Text ,TextInput, TouchableOpacity} from 'react-native'
import React from 'react'
import { useState } from 'react'


const screen1 = () => {

const user_stu="Student";
const user_staff="Staff";
let [user_type,setUser_type] = useState(user_stu);

  return (

    <View style={[style.main]}>
     <Text style={style.logo}>BEACON MARK</Text>

     <View style={style.form}>


      <Text style={[style.textcntr,style.textcolorwhite]}>{user_type} login</Text>

     {/* form container  */}
     <View style={style.formcntr}>
        
      <TextInput
        style={style.formcntrinput}
        placeholder={user_type+" ID"} />

      <TextInput
        style={style.formcntrinput}
        placeholder="Password"/>

      {/* border less buttons container */}
      <View style={[style.smallbtncntr]}>

       <TouchableOpacity style={style.btn} onPress={()=>{user_type===user_stu?setUser_type(user_staff):setUser_type(user_stu)}}>
        <Text style={style.borderlessbtntext}>{user_type===user_stu?user_staff:user_stu}</Text>
       </TouchableOpacity>

       <TouchableOpacity style={style.btn}>
        <Text style={style.borderlessbtntext}>Register?</Text>
       </TouchableOpacity>
       
      </View>

      {/* login button  */}
      <TouchableOpacity style={[style.submitbtn,{backgroundColor:'#ffffffff',justifyContent:'center',alignItems:'center',marginTop:40}]}>
        <Text style={[style.textcolorblack,style.sub,{fontWeight:'bold',fontSize:18}]}>Login</Text>
      </TouchableOpacity>

      {/* borderless "staff" button */}
      <TouchableOpacity style={style.borderlessbtntext}>
        <Text style={style.borderlessbtntext}>Forgot Password?</Text>
      </TouchableOpacity>

     
      </View>  
     </View>
    </View>
  )
}               

const style=StyleSheet.create({
main:{
  paddingTop:'15%',
  backgroundColor:'#13271fff',
  flexDirection:'row',
  flexWrap:'wrap',
  flex:1,
  justifyContent:'center',
  // alignItems:'stretch',
  paddingLeft:20,
  paddingRight:20
},

form:{marginTop:'30%',width:'100%',justifyContent:'center',alignItems:'center'},

textcntr:{
  fontSize:20,
  fontWeight:'bold'
},

formcntrinput:{
  height:50,
  borderColor:'gray',
  borderWidth:1,
  width:'100%',
  marginTop:20,
  paddingLeft:20,
  borderRadius:50,
  backgroundColor:'rgba(255,255,255,0.15)'
},

formcntr:{
  width:'80%',
  marginTop:30  
},
borderlessbtntext:{
  color:'#bb9891ff',
  marginTop:10,
  textAlign:'center',
  fontSize:16,
  fontWeight:'bold'
},

textcolorwhite:{
  color:'white'
},

textcolorblack:{
  color:'black'
},


smallbtncntr:{
  flexDirection:'row',
  justifyContent:'space-between'
},

submitbtn:{
  height:50,
  borderRadius:50,
  width:'100%',
  backgroundColor:'#ffffffff',
  
},

sub:{
  fontSize:16,
  fontWeight:'bold'   

},

logo:{
  fontSize:20,
  fontWeight:'bold',
  color:'#1d3e53ff',
  alignSelf:'flex-start',
  width:'100%',
  marginBottom:20

}
});

export default screen1