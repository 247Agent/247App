import type React from 'react';
import { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import logo from './assets/247A.png';

type Contact = {
  id: string;
  name: string;
  subtitle: string;
};

const contacts: Contact[] = [
  {
    id: 'me',
    name: 'ME',
    subtitle: 'Your authenticated secure account',
  },
  {
    id: 'persona-codex',
    name: 'Codex Operator',
    subtitle: 'Paired desktop persona on the secure relay',
  },
  {
    id: 'danger-agent',
    name: 'Danger Echo',
    subtitle: 'Plain-text local dev agent through Danger',
  },
];

export default function App(): React.JSX.Element {
  const [serverUrl, setServerUrl] = useState('http://2470.local');
  const [dangerEnabled, setDangerEnabled] = useState(false);
  const [dangerServerUrl, setDangerServerUrl] = useState(
    'http://localhost:2480/trpc'
  );
  const [selectedContact, setSelectedContact] = useState<Contact>(contacts[1]);
  const [draft, setDraft] = useState('Write a terse diff summary in markdown.');

  const routeLabel = dangerEnabled ? 'Danger Mode' : 'Secure Signal Path';
  const sendLabel = dangerEnabled
    ? 'Send Plain-Text Dev Message'
    : 'Encrypt + Send';
  const messageSamples = dangerEnabled
    ? [
        {
          role: 'danger',
          body: 'Danger Mode is ON. Messages here bypass Signal and land as plain text in PostgreSQL.',
        },
        {
          role: 'me',
          body: 'Create a fast local test agent and confirm the stub reply path works.',
        },
      ]
    : [
        {
          role: 'persona',
          body: '```ts\nconst answer = await solve(input);\n```',
        },
        {
          role: 'me',
          body: 'Can you also explain $x^2 + y^2 = z^2$ in plain language?',
        },
      ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.shell}>
        <View style={styles.hero}>
          <Image source={logo} style={styles.logo} resizeMode="contain" />
          <Text style={styles.eyebrow}>247A Mobile</Text>
          <Text style={styles.title}>
            Paired messaging for you and your desktop agents.
          </Text>
          <Text style={styles.subtitle}>
            Keep the secure relay path separate from Danger Mode. The relay
            should stay blind to plaintext. Danger is only for local dev speed.
          </Text>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text style={styles.panelTitle}>Secure Relay Settings</Text>
              <Text style={styles.badge}>Signal Path</Text>
            </View>
            <TextInput
              style={styles.input}
              value={serverUrl}
              onChangeText={setServerUrl}
              autoCapitalize="none"
            />
            <Text style={styles.help}>
              Relay URL for account auth, directory lookup, mailbox polling, and
              WebSocket pairing on the secure path.
            </Text>
          </View>

          <View style={[styles.panel, dangerEnabled && styles.dangerPanel]}>
            <View style={styles.panelHeader}>
              <Text style={styles.panelTitle}>Enable Danger Mode</Text>
              <Switch
                value={dangerEnabled}
                onValueChange={setDangerEnabled}
                trackColor={{ false: '#b8c5cb', true: '#d9652b' }}
              />
            </View>
            <Text style={styles.dangerWarning}>
              Danger Mode disables the normal Signal and security posture. Use
              it only for local development when you explicitly want plain-text
              messages through the `danger/` server.
            </Text>
            <TextInput
              style={styles.input}
              value={dangerServerUrl}
              onChangeText={setDangerServerUrl}
              autoCapitalize="none"
              editable={dangerEnabled}
            />
            <Text style={styles.help}>
              Danger server URL. Default dev target:
              `http://localhost:2480/trpc`
            </Text>
          </View>

          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Fastest Dev Flow</Text>
            <View style={styles.checklist}>
              <Text style={styles.checkItem}>1. Start PostgreSQL.</Text>
              <Text style={styles.checkItem}>2. Run `npm run dev:danger`.</Text>
              <Text style={styles.checkItem}>
                3. Enable Danger Mode and point this app at the Danger URL.
              </Text>
              <Text style={styles.checkItem}>
                4. Create an agent on desktop, then send a plain-text dev
                message from mobile.
              </Text>
            </View>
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
              Secure personas appear after desktop pairing. Danger contacts are
              strictly for non-secure local development.
            </Text>
          </View>

          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text style={styles.panelTitle}>Conversation</Text>
              <Text
                style={[
                  styles.badge,
                  dangerEnabled ? styles.badgeDanger : styles.badgeSecure,
                ]}
              >
                {routeLabel}
              </Text>
            </View>
            <Text style={styles.threadTitle}>{selectedContact.name}</Text>
            {messageSamples.map((message, index) => (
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
            <TouchableOpacity
              style={[
                styles.sendButton,
                dangerEnabled && styles.sendButtonDanger,
              ]}
            >
              <Text style={styles.sendLabel}>{sendLabel}</Text>
            </TouchableOpacity>
            <Text style={styles.help}>
              Secure mode preserves markdown, code fences, and inline LaTeX
              inside encrypted payloads. Danger mode exists only to speed up dev
              testing and bypasses that security model entirely.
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
  logo: {
    width: 72,
    height: 72,
    marginBottom: 12,
    borderRadius: 18,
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
  dangerPanel: {
    borderColor: '#d9652b',
    backgroundColor: '#fff0e4',
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  panelTitle: {
    fontFamily: 'Avenir Next',
    fontWeight: '700',
    fontSize: 18,
    color: '#1e2a2f',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: 'hidden',
    fontFamily: 'Avenir Next',
    fontWeight: '700',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  badgeSecure: {
    backgroundColor: '#d7e9d3',
    color: '#29503f',
  },
  badgeDanger: {
    backgroundColor: '#f4c1a6',
    color: '#7a2a14',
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
  dangerWarning: {
    color: '#7a2a14',
    lineHeight: 20,
    fontFamily: 'Avenir Next',
    fontWeight: '600',
  },
  checklist: {
    gap: 8,
  },
  checkItem: {
    color: '#3f4c52',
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
    backgroundColor: '#1e2a2f',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  sendButtonDanger: {
    backgroundColor: '#b7562b',
  },
  sendLabel: {
    color: '#fff8ec',
    fontFamily: 'Avenir Next',
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
