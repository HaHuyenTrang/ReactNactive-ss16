import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { setLanguage } from '../redux/slices/language.slice';
import { Picker } from '@react-native-picker/picker';

export default function LanguageSwitcher() {
    const language = useSelector((state: RootState) => state.language.language);
    const dispatch = useDispatch();

    const texts = {
        en: {
            description: 'This is a simple example about managing language in React Native, using useState to switch text.',
            author: 'Rikkei Academy Student',
        },
        vi: {
            description: 'Đây là một ví dụ đơn giản về việc quản lý ngôn ngữ trong React Native, sử dụng useState để chuyển đổi văn bản.',
            author: 'Học viên Rikkei',
        },
    };

    const currentText = texts[language];

    return (
        <View style={styles.container}>
            <Picker
                selectedValue={language}
                style={{ height: 50, width: 200 }}
                onValueChange={(value) => dispatch(setLanguage(value))}
            >
                <Picker.Item label="English" value="en" />
                <Picker.Item label="Tiếng Việt" value="vi" />
            </Picker>

            <Text style={styles.description}>{currentText.description}</Text>
            <Text style={styles.author}>{currentText.author}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'flex-start',
    },
    description: {
        marginTop: 20,
        fontSize: 16,
        color: '#333',
    },
    author: {
        marginTop: 15,
        fontWeight: 'bold',
        fontSize: 18,
    },
});
