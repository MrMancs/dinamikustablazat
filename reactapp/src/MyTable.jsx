import React from "react";
import "./MyTable.css"

export default class MyTable extends React.Component {
state = {
    style: {
            table: {
                border: "0px solid black",
                borderCollapse: "collapse",
            },
            td: {
                border: "1px solid black",
                borderCollapse: "collapse",
                width: "80px",
                height: "80px"
            },
    },

    rows: [],
}
    handleDelClick = rowIdx => {
        const oldRows = this.state.rows.slice() // shallow copy
        const newRows = [...oldRows]
        newRows.splice(rowIdx, 1) // delete
        this.setState({rows: [...newRows]} ) // rerender now
    }

    render() {
        return (
            <div>
                <style>

                </style>
                <table style={this.state.style.table}>
                    <tbody>
                        {/*
                        <tr>
                            <td style={this.state.style.td}>TODO {JSON.stringify(this.state.rows)}</td> <td style={this.state.style.td}>TODO</td>
                        </tr>
                        */}

                        {this.state.rows.map((word, wordIdx) =>
                            <tr key={wordIdx}>
                                <td>
                                    <button onClick={() => this.handleDelClick()}>Del Row</button>
                                </td>
                                {[...word].map((char, charIdx) => <td key={charIdx} style={this.state.style.td}>
                                    {char == "_" ? " " : char}
                                </td>)}
                            </tr>)}
                    </tbody>
                </table>
            </div>
        )
    }

    componentDidMount() {
        const words = this.props.data.split(" ")
        console.log("words", words)
        this.setState({rows: words})
    }
}