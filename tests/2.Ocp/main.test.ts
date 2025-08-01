
import { Circle, Rectangle, Triangle, Shape, Employee, FullTimeEmployee, PartTimeEmployee, Intern } from '../../Solid/2.Ocp/main';

describe('Shape', () => {
    let shapes: Shape;
    let circle: Circle;
    let rectangle: Rectangle;
    let triangle: Triangle;

    beforeEach(() => {
        circle = new Circle(5);
        rectangle = new Rectangle(4, 5);
        triangle = new Triangle(3);

        shapes = new Shape([circle, rectangle, triangle]);
    });

    test('should calculate total area of shapes', () => {
        expect(shapes.calculateArea()).toBeCloseTo(103.039);
    });

    test('should calculate area of circle', () => {
        expect(circle.calculateArea()).toBeCloseTo(78.54);
    });

    test('should calculate area of rectangle', () => {
        expect(rectangle.calculateArea()).toBeCloseTo(20);
    });

    test('should calculate area of triangle', () => {
        expect(triangle.calculateArea()).toBeCloseTo(4.5);
    });
    
})


describe('Employee', () => {
    let employee: Employee;
    let fullTimeEmployee: FullTimeEmployee;
    let partTimeEmployee: PartTimeEmployee;
    let intern: Intern;

    beforeEach(() => {
        employee = new Employee('Elon Musk');
        fullTimeEmployee = new FullTimeEmployee('Mark Zuckerberg');
        partTimeEmployee = new PartTimeEmployee('Larry Page');
        intern = new Intern('Bill Gates');
    });

    test('should throw an error when unknown employee type', () => {
        expect(() => employee.calculateSalary()).toThrow('Unknown employee type');
    });

    test('should calculate salary of full time employee', () => {
        expect(fullTimeEmployee.calculateSalary()).toBe(5000);
    });

    test('should calculate salary of part time employee', () => {
        expect(partTimeEmployee.calculateSalary()).toBe(3000);
    });

    test('should calculate salary of intern', () => {
        expect(intern.calculateSalary()).toBe(1000);
    });
});

