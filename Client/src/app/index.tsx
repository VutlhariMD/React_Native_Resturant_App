import {View, Text, ScrollView, TextInput, Image,Pressable,StyleSheet,StatusBar} from "react-native"


//Categories to allow users to choose acccording to them when they want to display them.
const categories = ["All","Burgers","Pizza","Chicken","Drinks"];

//List of foods available
const foods = [
  {
    id: "1",
    name: "Classic Burger",
    description: "Juicy beef burger with cheese",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    category: "Burgers",
  },
  {
    id: "2",
    name: "Chicken Pizza",
    description: "Delicious chicken and cheese pizza",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    category: "Pizza",
  },
  {
    id: "3",
    name: "Fried Chicken",
    description: "Crispy and tasty fried chicken",
    price: 95,
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600",
    category: "Chicken",
  },
];


export default function HomeScreen (){
  return (
    <View style={styles.container}>
    <Text style={styles.text}>  Welcome to our Restaurant!, I am Vutlhari</Text>

    </View>



  )
}

const styles = StyleSheet.create({
  container : {
   flexDirection: 'row',
   justifyContent: 'space-around',
   alignItems: 'center',
   padding: 20,
   backgroundColor:'#4e0041',
  },
  text: {
    color: '#FFFF',
    fontSize:24,
    fontFamily: 'sans-serif',
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,

  }


    
})