var twoSum = function(nums, target) {
    for (let i = 0; i < nums.length; i++) {     
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] == target){
                return [i, j]
            }
        }
    }
};
console.log(twoSum([2,7,7,2], 4))


// Raisonemment :
// - On itère l'array "nums"
// - On vérifie si nums[i] + nums[i] + 1 == target dans une boucle interne
// - Si oui :
//      -Retourne les index correspondant