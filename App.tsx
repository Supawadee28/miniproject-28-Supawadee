import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, FlatList, ScrollView,Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Post } from './components/Post';
import { useState } from 'react';
import Postdata from './post-data.json'
import { FontAwesome6} from "@expo/vector-icons"





export default function App() {

  const [count, setCount] = useState(0)
  const [showText, setShowText] = useState(false)

  return (

    <SafeAreaView style={{ gap: 2, padding: 20 , backgroundColor:"#ffffff" }}><ScrollView>
 <View >
      <Text style={{ fontSize: 35, fontWeight: 700 ,color:"#006ebc",marginBottom:10}}>  Facebook    </Text> 
 </View>

<View style={{flexDirection:"row"}}>
  
  <Image source={{ uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLKvooTZ5asIah7WrJXQzwubYPmjGRvOq-Cg&s"}} style={{width:40,height:40,marginLeft:5,borderRadius:50,marginBottom:15,marginTop:2}}/> 

 <View  style={{flexDirection:"row",marginLeft:10,gap:25,marginTop:10}}>
  <Text  style={{flexDirection:"row",gap:25}}> คุณกำลังคิดอะไรอยู่</Text>
  <View style={{flexDirection:"row",marginLeft:50,gap:25}}>
     <Text onPress={() =>{}}>< FontAwesome6 name="plus" size="20" color="black" float="righ"/></Text> 
      <Text onPress={() =>{}}>< FontAwesome6 name="facebook-messenger" size="20" color="black" float="righ"/></Text> 
      <Text onPress={() =>{}}>< FontAwesome6 name="magnifying-glass" size="20" color="black" float="righ"/></Text>   
      </View> 
    </View>     
</View> 

       <ScrollView horizontal={true}>

              <View style={{backgroundColor:"#f8f8f8",flexDirection:"row",marginBottom:15}}>
        
 
       <Image source={{ uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk8Yno1GZ0Ctfqg6etQglR_V1Vz0lz3kAT2K2syalMfw&s"}} style={{width:90,height:160,borderRadius:10}}/>
       <Image source={{ uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ6LJXTxfb1pEsUHqOq31ejn_Vrhk7Q2MBmN4trGsnkQ&s"}} style={{width:90,height:160,marginLeft:3,borderRadius:10}}/>
       <Image source={{ uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3YqJfT0efJlyGhQEoaWP032Mb0NWS95whQQ&s"}} style={{width:90,height:160,marginLeft:3,borderRadius:10}}/>
       <Image source={{ uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Lr0WhCkZ3WqYLSHmF1k2k3TiniMDfPqwXg&s"}} style={{width:90,height:160,marginLeft:3,borderRadius:10}}/>
       <Image source={{ uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkVdGruPvdFQky3sa9-4P6bGWUE1c_ntZwdsSX8zbB_w&s"}} style={{width:90,height:160,marginLeft:3,borderRadius:10}}/>
       <Image source={{ uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtqRe0qUN2orAuE5CuhFjJRuwBuk863c0hKA&s"}} style={{width:90,height:160,marginLeft:3,borderRadius:10}}/>
       <Image source={{ uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoJXpJET05e92TSA3nWpMbDutKh6QW9hA4xG5lbOecdA&s"}} style={{width:90,height:160,marginLeft:3,borderRadius:10}}/>
      </View>
   
      

     
    </ScrollView>
      
        {/*  หัวข้อ */}

        <FlatList
          data={Postdata}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (<Post name={item.name} caption={item.caption} profile_url={item.profile_url} story={item.story} />)}
          contentContainerStyle={{ gap: 10 }}
        />


     </ScrollView>
    </SafeAreaView>

  );
}

function PostCard() {
  return (
    <View style={{ backgroundColor: "pink", padding: 15, borderRadius: 20 }}>
      <Text style={{ fontSize: 25, fontWeight: 700 }}> Kaew </Text>
      <Text style={{ fontSize: 19 }}> ,,, </Text>
    </View>

  )
}   