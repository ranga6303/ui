import { View, Text } from 'react-native'
import React from 'react'
import Screen1 from './compos/Screen1'
const App = () => {
  console.log("hello")
  return (
    <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
      <Screen1 />
    </View>
  )
}

export default App