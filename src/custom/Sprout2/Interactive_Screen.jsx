import React,{useRef} from 'react';
import {View,Text,TouchableOpacity,Animated} from 'react-native';

export default function App(){
 const scale=useRef(new Animated.Value(1)).current;

 const animate=()=>{
   Animated.sequence([
     Animated.timing(scale,{toValue:1.5,duration:300,useNativeDriver:true}),
     Animated.timing(scale,{toValue:1,duration:300,useNativeDriver:true})
   ]).start();
 };

 return(
  <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
   <Animated.Text style={{fontSize:60,transform:[{scale}]}}>🐶</Animated.Text>
   <TouchableOpacity onPress={animate}>
    <Text>Tap Me</Text>
   </TouchableOpacity>
  </View>
 );
}