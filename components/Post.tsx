import {Text,View,Image,ScrollView} from "react-native";
import { useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";



type PostProps = {
    name: String,
    caption : String,
    profile_url : String
 

}




export function Post({name, caption ,profile_url} : PostProps) {
  const [Like, setLike]=useState(0)
  const [Comment, setComment]=useState(0)
  const [paper, setPaper]=useState(0)

  
           
    return(

      
      
          



    <View style={{backgroundColor:"#f8f8f8", padding:15,borderRadius:10,marginBottom:13}}> 
    
    <View style={{}}>
         
      
          
         </View> 
        
           
      
    <View style={{flexDirection:'row',alignItems:'center'}}>
          <Image source={{uri : `${profile_url}`}} style={{width:40,height:40,marginLeft:5,borderRadius:50,marginTop:5}} />
          <Text style={{fontSize:15,fontWeight:600,marginLeft:10}}>{name}</Text>
    </View>

          <Text style={{fontSize:16,marginTop:10,marginBottom:10}}> {caption} </Text>
          <Image source={{uri : `${profile_url}`}} style={{width:320,height:320,marginLeft:10,marginBottom:20}} />

      
      
     <View style={{flexDirection:'row',alignItems:'center',gap:"5"}}>

    <View style={{marginRight:20,marginLeft:25}}>
      <Text onPress={() =>{setLike(Like+1)}}>< FontAwesome6 name="thumbs-up" size="25" color="black"/></Text> 
      <Text>{Like}</Text>
      </View>
     <View style={{marginRight:20}}>
      <Text onPress={()=>{setComment(Comment+1)}}>< FontAwesome6 name="comment" size="25" color="black"/></Text> 
      <Text>{Comment}</Text></View>
      
      <View style={{marginLeft:0}}>
      <Text onPress={()=>{setPaper(paper+1)}}>< FontAwesome6 name="share" size="25" color="black"/></Text> 
       <Text>{paper}</Text>
       </View>
       </View>
      


      </View>
   
   
      
      
    
    
    
  

    )
}