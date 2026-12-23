import { useState } from 'react';
import { data, IItem } from './data';
import { ThemeProvider, useTheme } from './Context';
import './styles.css';

type Theme = 'light' | 'dark';

export function App() {
    const [currentTheme, setCurrentTheme] = useState<Theme>('light');

    function changeTheme() {
        setCurrentTheme(currentTheme === 'light' ? 'dark' : 'light');
    }

    return (
        <ThemeProvider theme={currentTheme}>
            <Layout changeTheme={changeTheme} />
        </ThemeProvider>
    );
}

function Layout({ changeTheme }: { changeTheme: () => void }) {
    const theme = useTheme();
    const className = `app app_${theme}`;

    return (
        <div className={className}>
            <button onClick={changeTheme}>Toggle theme</button>
            <List data={data} />
        </div>
    );
}

function List(props: { data: IItem[] }) {
    return (
        <div>
            {props.data.map((item) => (
                <ListItem caption={item.name} key={item.id} />
            ))}
        </div>
    );
}

function ListItem(props: { caption: string }) {
    const theme = useTheme();
    const className = `listItem listItem_${theme}`;
    return <div className={className}>{props.caption}</div>;
}
