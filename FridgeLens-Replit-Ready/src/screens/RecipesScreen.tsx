
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { fetchRecipes } from '../services/recipesService';
import { rankRecipes } from '../utils/recipeMatch';
import { listPantry } from '../services/pantryService';

export default function RecipesScreen() {
  const [rows, setRows] = React.useState<any[]>([]);

  React.useEffect(() => {
    (async () => {
      const [recipes, pantry] = await Promise.all([fetchRecipes(), listPantry()]);
      const ranked = rankRecipes(recipes, pantry).map(r => ({ id: r.id, title: r.title }));
      setRows(ranked);
    })();
  }, []);

  return (
    <ScrollView style={{flex:1, backgroundColor:'#fafafa', padding:16}}>
      <Text style={{fontSize:24, fontWeight:'700', marginBottom:8}}>Cook Now</Text>
      <Text style={{color:'#666', marginBottom:12}}>Ranked by pantry match & urgency.</Text>
      <View style={{backgroundColor:'white', borderRadius:16, padding:12}}>
        {rows.map(r => (
          <View key={r.id} style={{paddingVertical:12, borderBottomWidth:1, borderColor:'#eee'}}>
            <Text style={{fontWeight:'600'}}>{r.title}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
