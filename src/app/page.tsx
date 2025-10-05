'use client'
import { useState } from 'react';
import { Container, Paper, Tabs, Title, Text, Stack } from "@mantine/core";
import BudgetListPage from "./pages/BudgetListPage";
import BudgetPage from './pages/BudgetIncreasePage';
import SettingPage from './pages/SettingPage';
import { IconCashRegister, IconCoins, IconMoneybagPlus, IconSettings } from '@tabler/icons-react';


export default function Home() {
    const [activeTab, setActiveTab] = useState<string | null>('budget-list');
    return (
        <Container my={'xl'} pt={'xl'} maw={1200}>
            <Stack align='center' mb={'md'}>
                <IconCashRegister size={128} color={'white'} />
                <Title c={'#f9f9f9'} order={1} ta={'center'}>سامانه مدیریت منابع اعتباری</Title>
                <Text size={'xs'} fw={'light'} ta={'center'} c='white'>نسخه 1.0.0</Text>
            </Stack>
            <Tabs variant='pills' value={activeTab} onChange={setActiveTab}>
                <Paper bg={'white'} shadow='lg' radius={'md'} mb={'sm'} p={'xs'}>
                    <Tabs.List >
                        <Tabs.Tab value="budget-list" leftSection={<IconCoins size={16}/>}>منابع اعتبار</Tabs.Tab>
                        <Tabs.Tab value="budget-increase" leftSection={<IconMoneybagPlus size={16}/>}>افزودن اعتبار</Tabs.Tab>
                        <Tabs.Tab value="setting" leftSection={<IconSettings size={16}/>}>تنظیمات</Tabs.Tab>
                    </Tabs.List>
                </Paper>
                <Paper bg={'white'} shadow='lg' radius={'md'} mih={500} p={'sm'} >
                    <Tabs.Panel value="budget-list">
                        <BudgetListPage />
                    </Tabs.Panel>
                    <Tabs.Panel value="budget-increase">
                        <BudgetPage action/>
                    </Tabs.Panel>
                    <Tabs.Panel value="setting">
                        <SettingPage />
                    </Tabs.Panel>
                </Paper>
            </Tabs>
        </Container>
    );
}
