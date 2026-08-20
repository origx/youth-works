#include <stdio.h>
#include <stdlib.h>
#include <math.h>

// 激活函数（Sigmoid）
double sigmoid(double x) {
    return 1.0 / (1.0 + exp(-x));
}

// 激活函数的导数
double sigmoid_derivative(double x) {
    return x * (1.0 - x);
}

// 初始化权重和偏置
void initialize_weights(double **weights, int rows, int cols) {
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            weights[i][j] = ((double)rand() / RAND_MAX) * 2 - 1;
        }
    }
    printf("init_weights: %f, %f\n", weights[0][0], weights[0][1]);
}

void initialize_biases(double *biases, int size) {
    for (int i = 0; i < size; i++) {
        biases[i] = ((double)rand() / RAND_MAX) * 2 - 1;
    }
    printf("init_biases: %f\n", biases[0]);
}

// 前向传播
void forward_propagation(double *input, double **weights, double *biases, double *output, int input_size, int output_size) {
    for (int i = 0; i < output_size; i++) {
        output[i] = 0;
        for (int j = 0; j < input_size; j++) {
            output[i] += input[j] * weights[j][i];
        }
        output[i] += biases[i];
        output[i] = sigmoid(output[i]);
    }
    printf("output: %f\n", output[0]);
}

// 反向传播
void backward_propagation(double *input, double *output, double *expected_output, double **weights, double *biases, int input_size, int output_size, double learning_rate) {
    double *errors = (double *)malloc(output_size * sizeof(double));
    double *deltas = (double *)malloc(output_size * sizeof(double));

    for (int i = 0; i < output_size; i++) {
        errors[i] = expected_output[i] - output[i];
        deltas[i] = errors[i] * sigmoid_derivative(output[i]);
    }

    for (int i = 0; i < input_size; i++) {
        for (int j = 0; j < output_size; j++) {
            weights[i][j] += learning_rate * deltas[j] * input[i];
        }
    }

    for (int i = 0; i < output_size; i++) {
        biases[i] += learning_rate * deltas[i];
    }

    free(errors);
    free(deltas);
}

// 训练神经网络
void train(double **inputs, double **expected_outputs, double **weights, double *biases, int input_size, int output_size, int num_samples, int epochs, double learning_rate) {
    double *output = (double *)malloc(output_size * sizeof(double));

    for (int epoch = 0; epoch < epochs; epoch++) {
        printf("--Epoch--: %d\n", epoch);
        for (int sample = 0; sample < num_samples; sample++) {
            forward_propagation(inputs[sample], weights, biases, output, input_size, output_size);
            backward_propagation(inputs[sample], output, expected_outputs[sample], weights, biases, input_size, output_size, learning_rate);
        }
    }

    free(output);
}

int main() {
    int input_size = 2;
    int output_size = 1;
    int num_samples = 4;
    int epochs = 10;
    double learning_rate = 0.1;

    double **inputs = (double **)malloc(num_samples * sizeof(double *));
    double **expected_outputs = (double **)malloc(num_samples * sizeof(double *));
    for (int i = 0; i < num_samples; i++) {
        inputs[i] = (double *)malloc(input_size * sizeof(double));
        expected_outputs[i] = (double *)malloc(output_size * sizeof(double));
    }

    // 示例数据
    inputs[0][0] = 0; inputs[0][1] = 1; expected_outputs[0][0] = 0;
    inputs[1][0] = 1; inputs[1][1] = 0; expected_outputs[1][0] = 0;
    inputs[2][0] = 0; inputs[2][1] = 0; expected_outputs[2][0] = 0;
    inputs[3][0] = 1; inputs[3][1] = 1; expected_outputs[3][0] = 1;

    double **weights = (double **)malloc(input_size * sizeof(double *));
    for (int i = 0; i < input_size; i++) {
        weights[i] = (double *)malloc(output_size * sizeof(double));
    }
    double *biases = (double *)malloc(output_size * sizeof(double));

    initialize_weights(weights, input_size, output_size);
    initialize_biases(biases, output_size);

    train(inputs, expected_outputs, weights, biases, input_size, output_size, num_samples, epochs, learning_rate);

    double *output = (double *)malloc(output_size * sizeof(double));
    for (int i = 0; i < num_samples; i++) {
        forward_propagation(inputs[i], weights, biases, output, input_size, output_size);
        printf("Input: %f, %f, Output: %f\n", inputs[i][0], inputs[i][1], output[0]);
    }

    // 释放内存
    free(output);
    for (int i = 0; i < num_samples; i++) {
        free(inputs[i]);
        free(expected_outputs[i]);
    }
    free(inputs);
    free(expected_outputs);
    for (int i = 0; i < input_size; i++) {
        free(weights[i]);
    }
    free(weights);
    free(biases);

    return 0;
}