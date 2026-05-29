(function() {
    'use strict';
    window.MOORA = window.MOORA || {};

    var Engine = {
        calculateDenominators: function(alternatives, criteriaCount) {
            var denominators = [];
            for (var j = 0; j < criteriaCount; j++) {
                var sumOfSquares = 0;
                for (var i = 0; i < alternatives.length; i++) {
                    sumOfSquares += Math.pow(alternatives[i].values[j], 2);
                }
                var denom = Math.sqrt(sumOfSquares);
                denominators.push(denom === 0 ? 1 : denom);
            }
            return denominators;
        },

        normalize: function(alternatives, criteria) {
            var criteriaCount = criteria.length;
            var denominators = Engine.calculateDenominators(alternatives, criteriaCount);
            var matrix = [];

            for (var i = 0; i < alternatives.length; i++) {
                var row = [];
                for (var j = 0; j < criteriaCount; j++) {
                    row.push(alternatives[i].values[j] / denominators[j]);
                }
                matrix.push(row);
            }

            return { denominators: denominators, matrix: matrix };
        },

        weighted: function(normalizedMatrix, weights) {
            var result = [];
            for (var i = 0; i < normalizedMatrix.length; i++) {
                var row = [];
                for (var j = 0; j < normalizedMatrix[i].length; j++) {
                    row.push(normalizedMatrix[i][j] * weights[j]);
                }
                result.push(row);
            }
            return result;
        },

        calculateYi: function(weightedMatrix, criteriaTypes) {
            var results = [];
            for (var i = 0; i < weightedMatrix.length; i++) {
                var benefitSum = 0;
                var costSum = 0;
                for (var j = 0; j < criteriaTypes.length; j++) {
                    if (criteriaTypes[j] === 'benefit') {
                        benefitSum += weightedMatrix[i][j];
                    } else {
                        costSum += weightedMatrix[i][j];
                    }
                }
                results.push({
                    benefitSum: benefitSum,
                    costSum: costSum,
                    yi: benefitSum - costSum
                });
            }
            return results;
        },

        rank: function(alternatives, yiResults) {
            var combined = [];
            for (var i = 0; i < alternatives.length; i++) {
                combined.push({
                    rank: 0,
                    id: alternatives[i].id,
                    name: alternatives[i].name,
                    yi: yiResults[i].yi
                });
            }
            combined.sort(function(a, b) { return b.yi - a.yi; });
            for (var r = 0; r < combined.length; r++) {
                combined[r].rank = r + 1;
            }
            return combined;
        },

        runFull: function(alternatives, criteria) {
            if (!alternatives || alternatives.length < 2) return null;

            var weights = criteria.map(function(c) { return c.weight; });
            var types = criteria.map(function(c) { return c.type; });

            var normResult = Engine.normalize(alternatives, criteria);
            var weightedMatrix = Engine.weighted(normResult.matrix, weights);
            var yiResults = Engine.calculateYi(weightedMatrix, types);
            var ranking = Engine.rank(alternatives, yiResults);

            return {
                denominators: normResult.denominators,
                normalized: normResult.matrix,
                weighted: weightedMatrix,
                yi: yiResults,
                ranking: ranking
            };
        }
    };

    window.MOORA.Engine = Engine;
})();
