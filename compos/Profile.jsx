import react, {useState,useEffect, use} from 'react';
import { View, Text ,StyleSheet, ScrollView,Image,TouchableOpacity} from 'react-native'
import {Ionicons} from '@expo/vector-icons';
import api from './api';

export default function profile({logindetails}) {
  const details={
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      id: logindetails.userid,
      pass: logindetails.password,
      type: logindetails.usertype
    })
  };
  const userdetails_url="http://10.246.214.231:3000/api/login";//--->url for userdetails api<---
  const [userdata,setUserdata]=useState({});
  
  useEffect(() => {
    const fetchData = async () => {
      const data = await api(userdetails_url, details);
      setUserdata(data);
      console.log("tihs clg is from profile")
      console.log(userdata);
    };
    fetchData();
  }, []);
  return (
    <View style={styles.container}>

      
        {/* sticky header */}
      <View style={styles.header}>
       <Text style={{color:'#ffffffff',fontSize:20,fontWeight:'bold',alignSelf:'center',marginTop:'8%'}}>Profile</Text>
      </View>
      
      


        {/* scrollview */}
        <ScrollView style={styles.scrollview} contentContainerStyle={styles.scrollview_content}>
       {/* <View style={styles.scrollview}> */}
        
         {/* user_details container */}
         <View style={styles.user_container}>
          <Image
          source={require('../assets/user.png')}
          style={styles.user_image}
          />
          <View style={styles.user_form}>
            <Text style={styles.boldtext_light}>{userdata.username}</Text>
            <Text style={styles.normaltext_light}>{userdata.rollno}</Text>
            <Text style={styles.normaltext_light}>{userdata.branch} - {userdata.year} Year</Text>
            <Text style={styles.normaltext_light}>sec-{userdata.section}</Text>
            <Text style={styles.normaltext_light}>Phone: {userdata.phone}</Text>
            <Text style={styles.normaltext_light}>Email: {userdata.email}</Text>
          </View>
         </View>

         {/* user progress icons like marks etc */}
         <View style={styles.user_related_icons_container}>

          <View>
            <TouchableOpacity>
            <Ionicons style={styles.icons_dark} name="bar-chart-outline" size={30}  />
            <Text style={styles.iconslabel_dark}>Marks</Text>
            </TouchableOpacity>
          </View>
          
          <View>
            <TouchableOpacity>
            <Ionicons style={styles.icons_dark} name="stats-chart-outline" size={30}  />
            <Text style={styles.iconslabel_dark}>Attendance</Text>
            </TouchableOpacity>
          </View>

          <View>
            <TouchableOpacity>
            <Ionicons style={styles.icons_dark} name="trophy-outline" size={30} />
            <Text style={styles.iconslabel_dark}>Achievements</Text>
            </TouchableOpacity>
          </View>
           

          <View>
            <TouchableOpacity>
            <Ionicons style={styles.icons_dark} name="medal-outline" size={30}  />
            <Text style={styles.iconslabel_dark}>Rank</Text>
            </TouchableOpacity>
          </View>

          <View>
            <TouchableOpacity>
            <Ionicons style={styles.icons_dark} name="bar-chart-outline" size={30}  />
            <Text style={styles.iconslabel_dark}>Marks</Text>
            </TouchableOpacity>
          </View>

          <View>
            <TouchableOpacity>
            <Ionicons style={styles.icons_dark} name="stats-chart-outline" size={30}  />
            <Text style={styles.iconslabel_dark}>Attendance</Text>
            </TouchableOpacity>
          </View>

          <View>
            <TouchableOpacity>
            <Ionicons style={styles.icons_dark} name="trophy-outline" size={30}  />
            <Text style={styles.iconslabel_dark}>Achievements</Text>
            </TouchableOpacity>
          </View>

          <View>
            <TouchableOpacity>
            <Ionicons style={styles.icons_dark} name="medal-outline" size={30}  />
            <Text style={styles.iconslabel_dark}>Rank</Text>
            </TouchableOpacity>
          </View>

          
          
          
         </View>

         {/* general app settings */}
         <View style={styles.settings_container}>
          <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
           <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
           <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
           <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
           <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
           <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
           <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
           <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
           <TouchableOpacity style={styles.settings_touchables_dark}>  
            <View>
              <Text style={styles.settings_lable_dark}>Setting1</Text>
            </View>
          </TouchableOpacity>
         </View>

       {/* </View> */}
      

      </ScrollView>
      
      
    </View>
  )
}

const styles = StyleSheet.create({
  header:{
    width:'100%',
    height:70,
    // changesnotmade
    backgroundColor:'rgba(255,255,255,0.1)',
    }
  ,
  scrollview:{
    width:'100%',
    backgroundColor:'#000000ff',
    flex:1,
    
  },
  scrollview_content:{
    paddingBottom:30,
    alignItems:'center'
  }

  ,
  container:{
    flex:1,
    width:'100%',
    
    backgroundColor:'#272222ff'
  }
  ,
  user_container:{
    borderRadius:10,
    minHeight:100,
    width:'95%',
    backgroundColor:'rgba(32, 52, 45, 0.9)',
    marginTop:16,
    padding:12,
    flexDirection:'row',
    alignItems:'center'
  } 
  ,
  user_related_icons_container:{
    width:'95%',
    borderRadius:10,
    backgroundColor:'rgba(255,255,255,0.1)',
    marginTop:16,
    flexWrap:'wrap',
    flexDirection:'row',
    justifyContent:'space-around',
    alignItems:'center'
  }
  ,
  settings_container:{
    borderRadius:10,
    width:'95%',
    marginTop:16
  }
  ,
  user_image:{
    alignSelf:'flex-start',
    width:80,
    height:80,
    borderRadius:50,
    marginRight:12
    
  }
  ,
  user_form:{
    flex:1,
  }
  ,
  boldtext_light:{  
    fontWeight:'bold',
    fontSize:16,
    marginBottom:5
  }
  ,
  normaltext_light:{
    fontSize:14,
    marginBottom:3
  },
  icons_dark:{
    marginHorizontal:30,
    marginTop:15,
    color:'#ffffff'
  },
  icons_light:{
    marginHorizontal:30,
    marginTop:15,
    color:'#000000ff'
  },

  iconslabel_light:{
    color:'#060606ff',
    fontSize:14,
    marginBottom:15,
    textAlign:'center'
  },
  iconslabel_dark:{
    color:'#ffffff',
    fontSize:14,
    marginBottom:15,
    textAlign:'center'
  },
  settings_touchables_dark:{
    borderRadius:40,
    width:'100%',
    height:55,
    backgroundColor:'rgba(255,255,255,0.1)',
    marginTop:5,
    alignItems:'flex-start',
    justifyContent:'center',
    paddingLeft:10
  },
  settings_touchables_light:{
    borderRadius:10,
    width:'100%',
    height:'13%',
    backgroundColor:'#ffffffff',
    marginTop:5,
    alignItems:'flex-start',
    justifyContent:'center',
    paddingLeft:10
  },
  settings_lable_light:{
    color:'#000000ff',
    fontSize:16,
    fontWeight:'bold'
  },
  settings_lable_dark:{
    color:'#ffffffff',
    fontSize:16,
    fontWeight:'bold'
  }


})