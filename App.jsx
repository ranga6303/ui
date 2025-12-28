import { View, Text } from 'react-native'
import React from 'react'
import Screen1 from './compos/Screen1'
import Profile from './compos/Profile'
const App = () => {
  const logindetails={userid:"1234567890",
   usertype:"Student",
   password:"1234567890"}
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Profile logindetails={logindetails}/>
    </View>
  )
}

export default App                                    