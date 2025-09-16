import React from 'react';

import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
 
export default function ProductScreen({ navigation }) {

  return (
<SafeAreaView style={styles.safe}>
<ScrollView contentContainerStyle={{ padding:18 }}>
<View style={styles.headerRow}>
<TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}><Text style={{fontSize:18}}>←</Text></TouchableOpacity>
<Image source={require('../assets/logo_nike.png')} style={{width:90,height:30}} resizeMode="contain"/>
<View style={{width:36}}/>
</View>
 
        <View style={styles.hero}>
<Image source={require('../assets/login_img.png')} style={styles.heroImg} resizeMode="contain"/>
</View>
 
        <Text style={styles.title}>KYRIE INFINITY</Text>
<Text style={styles.category}>Calçados para Basquete</Text>
 
        <Text style={styles.description}>

          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vitae porta ante. Suspendisse a massa vitae justo lacinia accumsan.
</Text>
 
        <Text style={styles.priceLabel}>Preço</Text>
<Text style={styles.price}>$ 799</Text>
 
        <View style={{height:20}} />
 
        <View style={styles.bottomRow}>
<TouchableOpacity style={styles.circleBtn}><Image source={require('../assets/share_icon.png')} style={{width:22,height:22}}/></TouchableOpacity>
<TouchableOpacity style={[styles.circleBtn, {backgroundColor:'#0fbf8f'}]}><Image source={require('../assets/shopping_bag_icon.png')} style={{width:22,height:22}}/></TouchableOpacity>
</View>
 
      </ScrollView>
</SafeAreaView>

  );

}
 
const styles = StyleSheet.create({

  safe:{ flex:1, backgroundColor:'#fff' },

  headerRow:{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:6 },

  backBtn:{ padding:8 },
 
  hero:{ alignItems:'center', marginTop:6, marginBottom:8 },

  heroImg:{ width:300, height:160 },
 
  title:{ fontSize:26, fontWeight:'900', color:'#16385f', marginTop:6 },

  category:{ color:'#16385f', fontWeight:'700', marginTop:6 },

  description:{ marginTop:10, color:'#2a4b66', lineHeight:20 },
 
  priceLabel:{ marginTop:14, color:'#16385f', fontWeight:'700' },

  price:{ fontSize:28, fontWeight:'900', color:'#16385f' },
 
  bottomRow:{ flexDirection:'row', justifyContent:'flex-end', gap:12, marginTop:10 },

  circleBtn:{ width:56, height:56, borderRadius:28, backgroundColor:'#16385f', justifyContent:'center', alignItems:'center', marginLeft:8 }

});