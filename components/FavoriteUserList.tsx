import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { toggleFavorite } from '../redux/slices/favoriteUser.slice';

export default function FavoriteUserList() {
    const users = useSelector((state: RootState) => state.favoriteUsers.list);
    const dispatch = useDispatch();

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12 }}>
                List Favorites User
            </Text>

            <FlatList
                data={users}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View
                        style={{
                            borderBottomWidth: 1,
                            borderColor: '#ccc',
                            paddingVertical: 10,
                        }}
                    >
                        <Text style={{ fontWeight: 'bold' }}>UserName: {item.name}</Text>
                        <TouchableOpacity
                            onPress={() => dispatch(toggleFavorite(item.id))}
                            style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}
                        >
                            <Text>Favorites: </Text>
                            <Text style={{ fontSize: 20 }}>
                                {item.favorite ? '❤️' : '❓'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    );
}
