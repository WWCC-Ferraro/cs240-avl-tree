const Chai = require('chai');
const Node = require('../../src/avl/Node');
const expect = Chai.expect;

describe('AVL Tree Node', function() {
    let node;

    beforeEach(function() {
        node = new Node(5);
    });

    it('should have a left property', function() {
        expect(node).to.have.property('left');
        expect(node.left).to.be.null;
    });

    it('should have a right property', function() {
        expect(node).to.have.property('right');
        expect(node.right).to.be.null;
    });

    it('should have a value property', function() {
        expect(node).to.have.property('value');
        expect(node.value).to.equal(5);
    });

    it('should have a height property', function() {
        expect(node).to.have.property('height');
        expect(node.height).to.equal(1);
    });
});