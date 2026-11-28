var expect = function(val) {
    var toBe = function(newVal) {
        if (val === newVal) {
            return true;
        }
        else {
            throw new Error("Not Equal");
        }
    };
    var notToBe = function(newVal) {
        if (val !== newVal) {
            return true;
        }
        else {
            throw new Error("Equal");
        }
    };
    return {
        toBe: toBe,
        notToBe: notToBe
    };
};
