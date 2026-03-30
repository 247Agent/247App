import type React from 'react';
import { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Contact = {
  id: string;
  name: string;
  subtitle: string;
};

const contacts: Contact[] = [
  {
    id: 'me',
    name: 'ME',
    subtitle: 'Your authenticated account',
  },
  {
    id: 'persona-codex',
    name: 'Codex Operator',
    subtitle: 'Paired desktop persona via agentic CLI',
  },
  {
    id: 'persona-openrouter',
    name: 'Research Relay',
    subtitle: 'Paired desktop persona via OpenRouter',
  },
];

const sampleMessages = [
  {
    role: 'persona',
    body: '```ts\nconst answer = await solve(input);\n```',
  },
  {
    role: 'me',
    body: 'Can you also explain $x^2 + y^2 = z^2$ in plain language?',
  },
];

export default function App(): React.JSX.Element {
  const [serverUrl, setServerUrl] = useState('http://2470.local');
  const [selectedContact, setSelectedContact] = useState<Contact>(contacts[1]);
  const [draft, setDraft] = useState('Write a terse diff summary in markdown.');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.shell}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>247App</Text>
          <Text style={styles.title}>
            Paired messaging for you and your desktop agents.
          </Text>
          <Text style={styles.subtitle}>
            Mobile stays focused on auth, contacts, and encrypted chat. Persona
            creation stays on desktop.
          </Text>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Server Settings</Text>
            <TextInput
              style={styles.input}
              value={serverUrl}
              onChangeText={setServerUrl}
              autoCapitalize="none"
            />
            <Text style={styles.help}>
              Relay URL for auth, device directory lookup, mailbox polling, and
              WebSocket pairing.
            </Text>
          </View>

          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Contacts</Text>
            {contacts.map((contact) => (
              <TouchableOpacity
                key={contact.id}
                onPress={() => setSelectedContact(contact)}
                style={[
                  styles.contactRow,
                  selectedContact.id === contact.id && styles.contactRowActive,
                ]}
              >
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactSubtitle}>{contact.subtitle}</Text>
              </TouchableOpacity>
            ))}
            <Text style={styles.help}>
              Agentic personas appear here after a desktop device pairs and
              publishes them.
            </Text>
          </View>

          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Conversation</Text>
            <Text style={styles.threadTitle}>{selectedContact.name}</Text>
            {sampleMessages.map((message, index) => (
              <View
                key={`${message.role}-${index}`}
                style={[
                  styles.bubble,
                  message.role === 'me' ? styles.myBubble : styles.theirBubble,
                ]}
              >
                <Text style={styles.bubbleRole}>
                  {message.role.toUpperCase()}
                </Text>
                <Text style={styles.bubbleBody}>{message.body}</Text>
              </View>
            ))}
            <TextInput
              multiline
              style={[styles.input, styles.composer]}
              value={draft}
              onChangeText={setDraft}
            />
            <TouchableOpacity style={styles.sendButton}>
              <Text style={styles.sendLabel}>Encrypt + Send</Text>
            </TouchableOpacity>
            <Text style={styles.help}>
              Markdown, code fences, and inline LaTeX are preserved in the
              encrypted payload. Rendering can be upgraded without changing the
              protocol.
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3efe6',
  },
  shell: {
    flex: 1,
  },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#1e2a2f',
  },
  eyebrow: {
    color: '#d7e9d3',
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
    fontFamily: 'Avenir Next',
  },
  title: {
    color: '#fff8ec',
    fontSize: 29,
    lineHeight: 34,
    fontFamily: 'Avenir Next',
    fontWeight: '700',
  },
  subtitle: {
    color: '#d8ddd8',
    marginTop: 10,
    fontSize: 15,
    lineHeight: 21,
    fontFamily: 'Georgia',
  },
  content: {
    padding: 18,
    gap: 16,
  },
  panel: {
    backgroundColor: '#fff8ec',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#dbcdb8',
    gap: 10,
  },
  panelTitle: {
    fontFamily: 'Avenir Next',
    fontWeight: '700',
    fontSize: 18,
    color: '#1e2a2f',
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cdbda5',
    backgroundColor: '#fffdf8',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: 'Menlo',
    color: '#253136',
  },
  composer: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  help: {
    color: '#56636a',
    lineHeight: 18,
    fontFamily: 'Georgia',
  },
  contactRow: {
    borderRadius: 14,
    padding: 14,
    backgroundColor: '#ede6d8',
  },
  contactRowActive: {
    backgroundColor: '#d7e9d3',
  },
  contactName: {
    fontFamily: 'Avenir Next',
    fontWeight: '700',
    color: '#1b272d',
    fontSize: 16,
  },
  contactSubtitle: {
    marginTop: 4,
    color: '#4f5a60',
    fontFamily: 'Georgia',
  },
  threadTitle: {
    fontFamily: 'Avenir Next',
    fontWeight: '700',
    color: '#8a4b2f',
  },
  bubble: {
    borderRadius: 14,
    padding: 14,
  },
  myBubble: {
    backgroundColor: '#d7e9d3',
  },
  theirBubble: {
    backgroundColor: '#efe4cf',
  },
  bubbleRole: {
    fontSize: 12,
    fontFamily: 'Avenir Next',
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
    color: '#7a4f35',
  },
  bubbleBody: {
    fontFamily: 'Menlo',
    color: '#2a3135',
    lineHeight: 20,
  },
  sendButton: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: '#8a4b2f',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  sendLabel: {
    color: '#fff8ec',
    fontFamily: 'Avenir Next',
    fontWeight: '700',
  },
});
