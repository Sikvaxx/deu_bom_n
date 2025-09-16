import React from 'react';

import {

  View,

  Text,

  StyleSheet,

  Image,

  TouchableOpacity,

  SafeAreaView,

  ScrollView

} from 'react-native';
 
export default function HomeScreen({ navigation }) {

  return (
<SafeAreaView style={styles.safe}>
<View style={styles.header}>
<TouchableOpacity style={styles.hamburger}><View style={styles.line}/><View style={styles.line}/><View style={styles.line}/></TouchableOpacity>
<Image source={require('../assets/logo_nike.png')} style={styles.logo} resizeMode="contain"/>
<Image source={require('../assets/thumb_tennis_3.png')} style={styles.profile} />
</View>
 
      <ScrollView contentContainerStyle={{ paddingHorizontal:18 }}>
<View style={styles.thumbsRow}>
<View style={[styles.thumb, {backgroundColor: '#ffef59'}]}>
<Image source={require('../assets/thumb_tennis_2.png')} style={styles.thumbImg}/>
</View>
<View style={styles.thumb}>
<Image source={require('../assets/login_img.png')} style={styles.thumbImg}/>
</View>
<View style={styles.thumb}>
<Image source={require('../assets/thumb_tennis_3.png')} style={styles.thumbImg}/>
</View>
</View>
 
        <View style={styles.bigShoeWrapper}>
<Image source={require('../assets/login_img.png')} style={styles.bigShoe} resizeMode="contain"/>
</View>
 
        <Text style={styles.productTitle}>KYRIE INFINITY</Text>
<Text style={styles.subtitle}>Calçados para Basquete</Text>
 
        <Text style={styles.paragraph}>

          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vitae porta ante. Suspendisse a massa vitae justo lacinia accumsan.
</Text>
 
        <Text style={styles.priceLabel}>Preço</Text>
<Text style={styles.price}>$ 799</Text>
 
        <View style={styles.actionRow}>
<TouchableOpacity style={styles.iconBtn}><Image source={require('../assets/share_icon.png')} style={{width:22,height:22}}/></TouchableOpacity>
<TouchableOpacity style={styles.iconBtn}><Image source={require('../assets/shopping_bag_icon.png')} style={{width:22,height:22}}/></TouchableOpacity>
</View>
 
        <TouchableOpacity style={styles.viewProductBtn} onPress={() => navigation.navigate('Product')}>
<Text style={{color:'#fff',fontWeight:'700'}}>VER PRODUTO</Text>
</TouchableOpacity>
 
        <View style={{height:40}}/>
</ScrollView>
</SafeAreaView>

  );

}
 
const styles = StyleSheet.create({

  safe:{ flex:1, backgroundColor:'#fff' },

  header:{ flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal:18, paddingVertical:14 },

  hamburger:{ width:36, height:36, justifyContent:'center', alignItems:'flex-start' },

  line:{ width:20, height:2, backgroundColor:'#111', marginVertical:2 },

  logo:{ width:90, height:32 },

  profile:{ width:36, height:36, borderRadius:18, borderWidth:1, borderColor:'#ddd' },
 
  thumbsRow:{ flexDirection:'row', justifyContent:'space-between', marginTop:6 },

  thumb:{ width:86, height:86, borderRadius:14, backgroundColor:'#efefef', justifyContent:'center', alignItems:'center' },

  thumbImg:{ width:70, height:70 },
 
  bigShoeWrapper:{ alignItems:'center', marginTop:14, marginBottom:8 },

  bigShoe:{ width:260, height:160 },
 
  productTitle:{ fontSize:26, fontWeight:'900', color:'#16385f', marginTop:6 },

  subtitle:{ color:'#16385f', fontWeight:'700', marginTop:6 },

  paragraph:{ color:'#2a4b66', marginTop:10, lineHeight:20 },
 
  priceLabel:{ marginTop:14, color:'#16385f', fontWeight:'700' },

  price:{ fontSize:28, fontWeight:'900', color:'#16385f' },
 
  actionRow:{ flexDirection:'row', marginTop:10, gap:12 },

  iconBtn:{ width:44, height:44, borderRadius:22, backgroundColor:'#153f5d', justifyContent:'center', alignItems:'center', marginRight:8 },
 
  viewProductBtn:{

    marginTop:14,

    backgroundColor:'#f0c84b',

    paddingVertical:14,

    borderRadius:32,

    alignItems:'center',

    elevation:3

  }

});