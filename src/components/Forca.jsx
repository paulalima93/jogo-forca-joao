export default function Forca({erros}) {
    const estagios = [
        "",
        "O",
        "O\n|",
        " O\n/| ",
        " O\n/|\\",
        " O\n/|\\\n/ ",
        " O\n/|\\\n/ \\",
    ];

    return (
        <pre style={{ fontSize: '2.5rem', lineHeight: '1.2', height: '120px' }}>
           {estagios[erros]} 
        </pre>
    )
}