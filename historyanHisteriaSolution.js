//
//  historyanHisteriaSolution.js
//  
//
//  Created by Lucas Gomes Alves on 11/08/25.
//

const fs = require("node:fs")

class historyanHisteriaSolution{
    constructor(){
        this.left = []
        this.right = []
        this.fileSystem = fs
        this.totalDistance = 0
    }
    
    
    setup_lists(inputFilePath){
        const file = this.fileSystem.readFileSync(inputFilePath, "utf-8")
        const lines = file.split("\n")
        
        for(let i = 0; i < lines.length; i++){
            const [left, right] = lines[i].split("  ")
            this.left.push(left)
            this.right.push(right)
        }
    }
    
    sort_lists(){
        if(!this.left || !this.right){
            return null
        }
        
        let max_length = this.left.length
        
        for(let k = 0; k < max_length; k++){
            for(let m = 0; m < max_length; m++){
                if(this.left[k] < this.left[m]){
                    let swap = this.left[k]
                    this.left[k] = this.left[m]
                    this.left[m] = swap
                }
                
                if(this.right[k] < this.right[m]){
                    let swap = this.right[k]
                    this.right[k] = this.right[m]
                    this.right[m] = swap
                }
            }
        }
    }
    
    get_distance(){
        for(let k = 0; k < this.left.length; k++){
            this.totalDistance += Math.abs(this.left[k] - this.right[k])
        }
    }
}

module.exports = { historyanHisteriaSolution }
