import React from 'react';

import {

  View,

  Text,

  StyleSheet,

  Image,

  TextInput,

  TouchableOpacity,

  SafeAreaView,

  Platform

} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
 
export default function LoginScreen({ navigation }) {

  return (
<SafeAreaView style={styles.container}>
<LinearGradient colors={['#ffffff', '#ffffff']} style={styles.top}>
<Image source={require('../assets/login_img.png')} style={styles.logo} resizeMode="contain"/>
<Image source={require('../assets/login_img.png')} style={styles.shoe} resizeMode="contain"/>
</LinearGradient>
 
      <View style={styles.formContainer}>
<Text style={styles.title}>LOGIN</Text>
 
        <View style={styles.input}>
<Text style={styles.label}>E-MAIL</Text>
</View>
 
        <View style={styles.input}>
<Text style={styles.label}>SENHA</Text>
</View>
 
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Home')}>
<Text style={styles.btnText}>ENTRAR</Text>
</TouchableOpacity>
</View>
</SafeAreaView>

  );

}
 
const styles = StyleSheet.create({

  container:{ flex:1, backgroundColor:'#fff' },

  top:{ alignItems:'center', paddingTop: 10, height: 260 },

  logo:{ width:120, height:50, marginTop: 10, tintColor: undefined },

  shoe:{ width: 280, height: 120, marginTop: 5 },

  formContainer:{ paddingHorizontal: 22, marginTop: 10 },

  title:{ textAlign:'center', fontSize:22, fontWeight:'800', color:'#16385f', marginBottom:18 },

  input:{

    backgroundColor:'#f6f6f6',

    paddingVertical:18,

    paddingHorizontal:16,

    borderRadius:8,

    marginBottom:16,

    shadowColor:'#000',

    shadowOpacity:0.05,

    shadowRadius:6,

    elevation:2

  },

  label:{ color:'#16385f', fontWeight:'700' },

  btn:{

    marginTop:10,

    backgroundColor:'#f0c84b',

    paddingVertical:18,

    borderRadius:40,

    alignItems:'center',

    justifyContent:'center',

    shadowColor:'#000',

    shadowOpacity:0.15,

    shadowRadius:8,

    elevation:4

  },

  btnText:{ color:'#fff', fontSize:16, fontWeight:'700' }

});