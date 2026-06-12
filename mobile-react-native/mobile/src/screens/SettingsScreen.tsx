import React from 'react';
import { View, StyleSheet, ScrollView, Linking } from 'react-native';
import { List, Switch, Divider, Text } from 'react-native-paper';

export default function SettingsScreen() {
    const [isDark, setIsDark] = React.useState(false);
    const [notifications, setNotifications] = React.useState(true);

    return (
        <ScrollView style={styles.container}>
            <List.Section>
                <List.Subheader>Appearance</List.Subheader>
                <List.Item
                    title="Dark Mode"
                    left={() => <List.Icon icon="theme-light-dark" />}
                    right={() => <Switch value={isDark} onValueChange={setIsDark} />}
                />
            </List.Section>
            <Divider />

            <List.Section>
                <List.Subheader>Notifications</List.Subheader>
                <List.Item
                    title="Daily Reminders"
                    description="Get notified about pending EMIs at 9 AM"
                    left={() => <List.Icon icon="bell" />}
                    right={() => <Switch value={notifications} onValueChange={setNotifications} />}
                />
            </List.Section>
            <Divider />

            <List.Section>
                <List.Subheader>Data & Storage</List.Subheader>
                <List.Item
                    title="Backup Data"
                    description="Export your data to a file"
                    left={() => <List.Icon icon="cloud-upload" />}
                    onPress={() => { }}
                />
                <List.Item
                    title="Restore Data"
                    description="Import data from a backup file"
                    left={() => <List.Icon icon="cloud-download" />}
                    onPress={() => { }}
                />
            </List.Section>

            <View style={styles.footer}>
                <Text style={styles.version}>EMI Khata v1.0.0</Text>
                <Text style={styles.copy}>Made with ❤️ for Local Business</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    footer: {
        padding: 30,
        alignItems: 'center'
    },
    version: {
        color: '#888',
        marginBottom: 5
    },
    copy: {
        color: '#aaa',
        fontSize: 12
    }
});
